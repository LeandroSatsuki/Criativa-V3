import type { Config, Context } from '@netlify/functions';
import { getEnv } from './_shared/env';
import { claimStore, conditionalStore } from './_shared/visit-submission';
import { getJsonStore } from './_shared/storage';
import { sweepUploads, type StoredChunk } from './_shared/upload-recovery';
import type { VisitSummary } from './_shared/visit-summary';
import type { AppData } from './_shared/data';

export default async (_request: Request, context: Context) => {
  if ((context.deploy?.context || getEnv('CONTEXT')) !== 'production' || getEnv('BACKEND_SYNC_PROVIDER') !== 'google-v1'
    || getEnv('UPLOAD_RECOVERY_DISABLED') === 'true') return;

  const uploads = conditionalStore('criativa-visit-uploads');
  const state = conditionalStore('criativa-upload-recovery');
  const key = 'observed-v1';
  const [listed, previous] = await Promise.all([
    uploads.list({ prefix: 'uploads/' }), state.getWithMetadata(key, { type: 'json' }),
  ]);
  const prior = (previous?.data || {}) as Record<string, number>;
  const { ledger, outcome } = await sweepUploads(listed.blobs, prior, {
    async read(entry) {
      const blob = await uploads.getWithMetadata(entry.key, { type: 'json' });
      return blob && blob.etag === entry.etag ? blob.data as StoredChunk : null;
    },
    visits: {
      ...claimStore,
      async index(record) {
        await claimStore.index(record);
        const pending = await getJsonStore('criativa-pending-visit-summaries').get<VisitSummary>('visits/' + record.visitId);
        if (!pending?.photoCount || pending.payload.user?.id !== record.payload.user.id) throw new Error('Indice pendente ainda indisponivel');
      },
    },
    summaries: id => Promise.all(['criativa-visit-summaries', 'criativa-pending-visit-summaries']
      .map(name => getJsonStore(name).get<VisitSummary>('visits/' + id))),
    async legacyOwner(id) {
      const data = await getJsonStore('criativa-config').get<AppData>('latest');
      if (!data) throw new Error('Cadastro temporariamente indisponivel');
      const p = data.promoters.find(p => p.id === id);
      if (!p || p.status === 'INATIVO' || (p.role && p.role !== 'FIELD_OPS')) return null;
      return { id, name: p.name, user: p.user, role: 'FIELD_OPS', region: p.region };
    },
  });
  if (JSON.stringify(ledger) !== JSON.stringify(prior)) {
    await state.setJSON(key, ledger, previous?.etag ? { onlyIfMatch: previous.etag } : { onlyIfNew: true });
  }
  console.info(JSON.stringify({ event: 'upload_recovery', outcome, observed: Object.keys(ledger).length }));
};

// Separate from the Google queue worker. Never calls Drive or Sheets directly.
export const config: Config = { schedule: '3,13,23,33,43,53 * * * *' };
