import type { Config, Context } from '@netlify/functions';
import { json } from './_shared/json';
import { authenticate } from './_shared/auth';
import { canAccessVisit } from './_shared/visit-access';
import { getVisit } from './_shared/visits';
import { isAnalysisDraft } from './_shared/visit-claim';
import { syncVisitRecord } from './_shared/sync';

export default async (request: Request, context: Context) => {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405);
  }

  const auth = await authenticate(request);
  if (!auth) {
    return json({ error: 'Não autorizado' }, 401);
  }

  const visitId = context.params.id as string | undefined;
  if (!visitId) {
    return json({ error: 'ID da visita é obrigatório' }, 400);
  }

  const visit = await getVisit(visitId);
  if (!visit || !canAccessVisit(visit, auth) || isAnalysisDraft(visit)) {
    return json({ error: 'Visita não encontrada' }, 404);
  }

  if (visit.syncStatus === 'enviado') return json({ visitId, syncStatus: visit.syncStatus });
  const result = await syncVisitRecord({
    ...visit,
    syncStatus: 'reenviar',
  }, { recoverDeadLetter: true });

  const status = result.syncStatus === 'enviando' ? 202 : 200;
  return json(result, status);
};

export const config: Config = {
  path: '/api/sync/:id/retry',
  method: ['POST'],
};
