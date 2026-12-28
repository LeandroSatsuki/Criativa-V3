import type { Config, Context } from '@netlify/functions';
import { json } from './_shared/json';
import { authenticate } from './_shared/auth';
import { canAccessVisit } from './_shared/visit-access';
import { startBackgroundSync } from './_shared/background-sync-trigger';
import { generateVisitId, listVisits } from './_shared/visits';
import { submitVisit } from './_shared/visit-submission';

export default async (request: Request, _context: Context) => {
  const auth = await authenticate(request);
  if (!auth) {
    return json({ error: 'Não autorizado' }, 401);
  }

  if (request.method === 'GET') {
    const visits = await listVisits();
    return json(auth.role === 'SUPERVISOR'
      ? visits
      : visits.filter((visit) => canAccessVisit(visit, auth)));
  }

  if (request.method === 'POST') {
    const payload = await request.json().catch(() => ({}));
    const visitId = payload?.visitId || generateVisitId();
    const submission = await submitVisit({
      ...payload,
      visitId,
      user: {
        id: auth.sub,
        name: auth.name,
        role: auth.role,
        region: auth.region,
        user: auth.user,
      },
    });
    if (submission.kind === 'conflict') return json({ error: 'Registro divergente. Envio preservado.' }, 409);
    const { record } = submission;
    const syncStarted = submission.kind === 'existing' || await startBackgroundSync(request, record.visitId);

    return json({
      visitId: record.visitId,
      syncStatus: record.syncStatus,
      updatedAt: record.updatedAt,
      syncStarted,
    }, 201);
  }

  return json({ error: 'Method not allowed' }, 405);
};

export const config: Config = {
  path: '/api/visits',
};
