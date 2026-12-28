import { getStore } from '@netlify/blobs-conditional';
import { claimVisit, type VisitClaimStore } from './visit-claim.ts';
import { indexVisit, upsertVisit, type VisitRecord } from './visits.ts';

// The existing SDK remains in place for ordinary reads. Use conditional writes
// only for the initial handoff, before any Google acknowledgements exist.
export const conditionalStore = (name: string) => {
  const siteID = process.env.NETLIFY_BLOBS_SITE_ID;
  const token = process.env.NETLIFY_BLOBS_TOKEN;
  return getStore({ name, consistency: 'strong', ...(siteID && token ? { siteID, token } : {}) });
};

export const claimStore: VisitClaimStore = {
  async read(id) {
    const entry = await conditionalStore('criativa-visits').getWithMetadata('visits/' + id, { type: 'json' });
    return entry && { record: entry.data as VisitRecord, etag: entry.etag };
  },
  async write(record, etag) {
    const result = await conditionalStore('criativa-visits').setJSON('visits/' + record.visitId, record,
      etag ? { onlyIfMatch: etag } : { onlyIfNew: true });
    if (result.modified && !result.etag) {
      const saved = await claimStore.read(record.visitId);
      if (!saved || saved.record.updatedAt !== record.updatedAt || saved.record.sourceUploadId !== record.sourceUploadId
        || saved.record.payload?.user?.id !== record.payload.user.id) throw new Error('Gravação ainda não confirmada');
    }
    return result.modified;
  },
  index: indexVisit,
};

export async function submitVisit(payload: any, uploadId?: string, analysisOnly = false) {
  if (!('Netlify' in globalThis) && (process.env.VERCEL || process.env.VERCEL_ENV)) {
    return { kind: 'created', record: await upsertVisit(payload) } as const;
  }
  return claimVisit(claimStore, payload, uploadId, analysisOnly);
}
