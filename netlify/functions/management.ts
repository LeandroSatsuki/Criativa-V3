import type { Config } from '@netlify/functions';
import { authenticate } from './_shared/auth';
import { refreshAppData } from './_shared/data';
import { getEnv } from './_shared/env';
import { json } from './_shared/json';
import { getSupervisorAccessError } from './_shared/supervisor-access';
import { isRegistryPrivate, privateRegistryId, registryToken } from './_shared/registry-access.ts';
import { registryHttp } from './_shared/registry-http.ts';
import { sheetsRegistry } from './_shared/registry-sheet.ts';

export default async function management(request: Request) {
  try {
    const actor = await authenticate(request);
    const error = getSupervisorAccessError(actor);
    if (error) return json({ error: error.message }, error.status);
    const id = privateRegistryId();
    if (!id) return json({ error: 'A base privada de gestão ainda não foi configurada.' }, 503);
    const allowed = (getEnv('BACKEND_REGISTRY_EDITOR_IDS') ?? '').split(',').map(x => x.trim()).filter(Boolean);
    return await registryHttp(request, {
      actor, secret: getEnv('BACKEND_REGISTRY_VERSION_SECRET') ?? '', allowed,
      repo: sheetsRegistry(id, registryToken), isPrivate: () => isRegistryPrivate(id),
      refresh: refreshAppData,
    });
  } catch {
    return json({ error: 'Não foi possível conferir o acesso à gestão.' }, 503);
  }
}
export const config: Config = { path: '/api/management' };
