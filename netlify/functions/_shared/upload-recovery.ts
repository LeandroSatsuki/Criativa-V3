import { createHash } from 'node:crypto';
import { AUTHORIZED_DISCARD } from '../../../src/services/authorizedQueueDiscard.ts';
import { VISIT_PAYLOAD_CHUNK_MAX_BYTES } from '../../../src/services/visitPayload.ts';
import { parseBrasiliaDate } from './time.ts';
import { mapWithConcurrency } from './async-pool.ts';
import { claimVisit, isAnalysisDraft, type VisitClaimStore } from './visit-claim.ts';
import type { VisitRecord } from './visits.ts';
import type { VisitSummary } from './visit-summary.ts';

export const MAX_CHUNKS = 48;
export const MAX_VISIT_PAYLOAD_BYTES = 64 * 1024 * 1024;
export const QUIET_MS = 15 * 60_000;
type Owner = { id: string; name: string; user: string; role: string; region?: string };
export type StoredChunk = {
  value: string; createdAt: string;
  // Older clients also use the same endpoint. Only pre-deploy fragments lack these fields.
  index?: number; total?: number; visitId?: string; owner?: Owner;
};
type Entry = { key: string; etag: string };
type Group = { parts: Entry[]; ownerId: string; uploadId: string; signature: string };
type Ledger = Record<string, number>;
type Dependencies = {
  read: (entry: Entry) => Promise<StoredChunk | null>;
  visits: VisitClaimStore;
  summaries: (id: string) => Promise<(VisitSummary | null)[]>;
  legacyOwner: (id: string) => Promise<Owner | null>;
};
const sha = (text: string) => createHash('sha256').update(text).digest('hex');

export function groupUploads(entries: Entry[]) {
  const groups = new Map<string, Group>();
  for (const entry of entries) {
    const match = /^uploads\/([A-Za-z0-9_-]{1,128})\/([a-f0-9]{32})\/(\d{3})$/.exec(entry.key);
    if (!match) continue;
    const [, ownerId, uploadId] = match;
    const key = ownerId + '/' + uploadId;
    const group = groups.get(key) || { parts: [], ownerId, uploadId, signature: '' };
    group.parts.push(entry);
    groups.set(key, group);
  }
  return [...groups.values()].filter(group => {
    group.parts.sort((a,b) => a.key.localeCompare(b.key));
    if (group.parts.length > MAX_CHUNKS || group.parts.some((p,i) => !p.etag || Number(p.key.slice(-3)) !== i)) return false;
    group.signature = sha(JSON.stringify(group.parts.map(p => [p.key, p.etag])));
    return true;
  });
}

function validPhotos(payload: any) {
  if (!Array.isArray(payload.photos?.FACHADA) || !payload.photos.FACHADA.length || (!payload.photos?.CHECKOUT?.length
    && !(payload.automaticCheckout?.reason === 'end_of_day' && payload.automaticCheckout.scheduledAt === payload.checkOutTime))) return false;
  const sources = [payload.photos, payload.returnsPhotosByIndustry,
    ...Object.values(payload.industryExecutions || {}).map((e: any) => e?.photos)];
  for (const source of sources) {
    for (const photos of Object.values(source || {})) {
      if (!Array.isArray(photos)) return false;
      for (const photo of photos) {
        if (typeof photo !== 'string' || photo.length < 12 || photo.length % 4 || !/^[A-Za-z0-9+/]+={0,2}$/.test(photo)) return false;
        const bytes = Buffer.from(photo, 'base64');
        if (bytes.readUInt16BE(0) !== 0xffd8 || bytes.readUInt16BE(bytes.length - 2) !== 0xffd9) return false;
      }
    }
  }
  return true;
}

const eligible = (p: any, owner: Owner, now: number) => {
  if (typeof p?.checkInTime !== 'string' || typeof p?.checkOutTime !== 'string') return false;
  const start = parseBrasiliaDate(p?.checkInTime).getTime();
  const end = parseBrasiliaDate(p?.checkOutTime).getTime();
  return owner.role === 'FIELD_OPS' && !!owner.name && !!owner.user && p?.user?.id === owner.id
    && p.user.user === owner.user && p.draftOwnerId === owner.id
    && /^VISIT-[A-Z0-9]{6,32}$/.test(p.visitId) && p.visitId !== AUTHORIZED_DISCARD.visitId
    && !!p.currentStoreId && typeof p.currentStore === 'string' && !!p.currentStore.trim()
    && start <= end && end <= now && !p.googleSync && !p.driveSync && validPhotos(p);
};

async function recover(group: Group, deps: Dependencies, now: number) {
  const { parts, ownerId, uploadId } = group;
  const last = await deps.read(parts[parts.length - 1]);
  if (!last) return 'changed';
  if (!last.value?.trimEnd().endsWith('}') || (last.total != null && last.total !== parts.length)) return 'incomplete';
  const chunks = await mapWithConcurrency(parts, 4, (entry, i) =>
    i === parts.length - 1 ? Promise.resolve(last) : deps.read(entry));
  let size = 0;
  const hash = createHash('sha256');
  for (const [i, chunk] of chunks.entries()) {
    if (!chunk) return 'changed';
    const at = Date.parse(chunk.createdAt);
    if (!Number.isFinite(at) || typeof chunk.value !== 'string' || !chunk.value) return 'invalid';
    if (now - at < QUIET_MS) return 'recent';
    const bytes = Buffer.byteLength(chunk.value);
    size += bytes;
    if (bytes > VISIT_PAYLOAD_CHUNK_MAX_BYTES || size > MAX_VISIT_PAYLOAD_BYTES
      || (chunk.index != null && chunk.index !== i) || (chunk.total != null && chunk.total !== parts.length)) return 'invalid';
    hash.update(chunk.value);
  }
  if (hash.digest('hex').slice(0,32) !== uploadId) return 'invalid';
  let payload: any;
  try { payload = JSON.parse(chunks.map(c => c!.value).join('')); } catch { return 'invalid'; }
  const id = payload?.visitId;
  if (typeof id !== 'string' || !/^VISIT-[A-Z0-9]{6,32}$/.test(id)
    || chunks.some(c => c!.visitId != null && c!.visitId !== id)) return 'invalid';
  const current = (await deps.visits.read(id))?.record;
  if (current && current.payload?.user?.id !== ownerId) return 'conflict';
  if (current && !isAnalysisDraft(current) && current.sourceUploadId !== uploadId) return 'existing';
  const [summary, pending] = await deps.summaries(id);
  if (current && !isAnalysisDraft(current)) {
    if (current.syncStatus !== 'pendente' || (summary?.photoCount && pending?.photoCount)) return 'existing';
    if ([summary, pending].some(s => s && (s.syncStatus !== 'pendente' || s.payload.user?.id !== ownerId))) return 'conflict';
    // Repair a crash between the atomic insert and publication to the normal queue.
    return ensureIndexed(current, deps);
  }
  if ([summary, pending].some(s => s && (!current || s.photoCount || s.syncStatus !== 'pendente' || s.payload.user?.id !== ownerId))) return 'conflict';
  const owner = last.owner || await deps.legacyOwner(ownerId);
  if (!owner || owner.id !== ownerId || !eligible(payload, owner, now)) return 'invalid';
  const result = await claimVisit(deps.visits, { ...payload, user: owner }, uploadId);
  if (result.kind !== 'created') return result.kind;
  return 'recovered';
}

async function ensureIndexed(record: VisitRecord, deps: Dependencies) {
  const fresh = await deps.visits.read(record.visitId);
  if (fresh?.record.updatedAt !== record.updatedAt || fresh.record.syncStatus !== 'pendente') return 'changed';
  await deps.visits.index(fresh.record);
  return 'reindexed';
}

// A changed part gets a new fingerprint and a new quiet period. Terminal entries
// are kept only while the original parts exist. No photo data goes into the ledger.
export async function sweepUploads(entries: Entry[], prior: Ledger, deps: Dependencies, now = Date.now()) {
  const ledger: Ledger = {};
  const groups = groupUploads(entries);
  for (const g of groups) ledger[g.signature] = prior[g.signature] ?? now;
  const candidate = groups.filter(g => ledger[g.signature] > 0 && now - ledger[g.signature] >= QUIET_MS)
    .sort((a,b) => ledger[a.signature] - ledger[b.signature])[0];
  if (!candidate) return { ledger, outcome: 'idle' };
  let outcome: string;
  try { outcome = await recover(candidate, deps, now); } catch { outcome = 'retry'; }
  ledger[candidate.signature] = ['retry','changed','recent'].includes(outcome) ? now : 0;
  return { ledger, outcome };
}
