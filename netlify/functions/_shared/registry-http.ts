import { RegistryError, saveRegistry, viewRegistry, type Principal, type Repo } from './registry.ts';

type Access = {
  actor: Principal | null;
  secret: string;
  allowed: string[];
  repo: Repo;
  isPrivate: () => Promise<boolean>;
  refresh: () => Promise<unknown>;
};

const reply = (data: unknown, status = 200) => Response.json(data, {
  status, headers: { 'Cache-Control': 'private, no-store', 'Vary': 'Authorization' },
});

export async function registryHttp(request: Request, access: Access) {
  const { actor, repo, secret } = access;
  if (!actor) return reply({ error: 'Faça login novamente.' }, 401);
  if (actor.role !== 'SUPERVISOR') return reply({ error: 'Acesso exclusivo da supervisão.' }, 403);
  if (!['GET', 'POST'].includes(request.method)) return reply({ error: 'Método indisponível.' }, 405);
  try {
    if (secret.length < 32) throw new RegistryError('Gestão não configurada.', 503);
    const enabled = access.allowed.includes(actor.sub) && await access.isPrivate();
    if (request.method === 'GET') {
      const view = viewRegistry(await repo.read(), secret, actor, new URL(request.url).searchParams);
      if (!enabled) return reply({ ...view, mode: 'readonly',
        promoters: view.promoters.map(({ user, ...p }) => p) });
      return reply(view);
    }
    if (!enabled) return reply({ error: 'Cadastro em modo de consulta.' }, 403);
    if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') {
      return reply({ error: 'Formato inválido.' }, 415);
    }
    const body = await request.text();
    if (body.length > 16384) return reply({ error: 'Ficha muito grande.' }, 413);
    let command;
    try { command = JSON.parse(body); } catch { return reply({ error: 'Pedido inválido.' }, 400); }
    if (!command || typeof command !== 'object' || Array.isArray(command)) return reply({ error: 'Pedido inválido.' }, 400);
    const saved = await saveRegistry(repo, actor, secret, command);
    try {
      await access.refresh();
    } catch {
      // Pedido já confirmado no Sheets. Não sugerir uma nova criação.
      return reply({ ...saved, pendingCacheRefresh: true });
    }
    return reply(saved);
  } catch (error) {
    if (error instanceof RegistryError) return reply({ error: error.message }, error.status);
    return reply({ error: 'Não foi possível conferir os cadastros. Atualize a lista.' }, 503);
  }
}
