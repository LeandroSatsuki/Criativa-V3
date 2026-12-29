import { getEnv } from './env.ts';
import { RegistryError } from './registry.ts';
import type { SheetTable } from './promoter-sheet.ts';

const unavailable = () => new RegistryError('Acesso privado ao cadastro indisponível.', 503);
export function privateRegistryId() {
  const id = getEnv('BACKEND_REGISTRY_SHEET_ID');
  if (!id) return '';
  if (!/^[\w-]{25,100}$/.test(id) || id !== getEnv('BACKEND_GOOGLE_SHEETS_ID')) throw unavailable();
  return id;
}

async function client() {
  const credential = JSON.parse(getEnv('BACKEND_REGISTRY_SERVICE_ACCOUNT') || '{}');
  if (credential.type !== 'service_account' || !credential.private_key
    || !/^criativa-cadastros@[\w-]+\.iam\.gserviceaccount\.com$/.test(credential.client_email)) throw unavailable();
  const { JWT } = await import('google-auth-library');
  return new JWT({ email: credential.client_email, key: credential.private_key,
    scopes: ['https://www.googleapis.com/auth/spreadsheets', 'https://www.googleapis.com/auth/drive.metadata.readonly'] });
}

let cached: ReturnType<typeof client> | undefined;
export async function registryToken() {
  try {
    const signer = await (cached ??= client());
    const { token } = await signer.getAccessToken();
    if (token) return token;
  } catch {
    cached = undefined;
  }
  throw unavailable();
}

export async function isRegistryPrivate(id: string, getToken = registryToken) {
  try {
    const query = 'fields=capabilities(canEdit),permissions(type,role),trashed';
    const [metadata, probe] = await Promise.all([
      fetch('https://www.googleapis.com/drive/v3/files/' + id + '?' + query, {
        signal: AbortSignal.timeout(5000), redirect: 'error', cache: 'no-store',
        headers: { Authorization: 'Bearer ' + await getToken() },
      }),
      fetch('https://docs.google.com/spreadsheets/d/' + id + '/gviz/tq?sheet=PROMOTORES&headers=1&tq=select%20A%20limit%200', {
        signal: AbortSignal.timeout(5000), redirect: 'manual', cache: 'no-store',
      }),
    ]);
    await probe.body?.cancel();
    if (!metadata.ok || ![301,302,303,307,308,401,403].includes(probe.status)) return false;
    if (probe.status < 400 && !probe.headers.get('location')?.startsWith('https://accounts.google.com/')) return false;
    const file = await metadata.json();
    return file.trashed === false && file.capabilities?.canEdit === true
      && Array.isArray(file.permissions) && file.permissions.some((p: { role: string }) => p.role === 'owner')
      && file.permissions.every((p: { type: string }) => p.type === 'user');
  } catch {
    return false;
  }
}

export async function readPrivateConfig(id: string, getToken = registryToken): Promise<SheetTable[]> {
  const query = new URLSearchParams({ valueRenderOption: 'UNFORMATTED_VALUE' });
  for (const range of ['INDUSTRIAS!A:A','PROMOTORES!A:AZ','CADASTRO_LOJAS!A:AZ']) query.append('ranges', range);
  const res = await fetch('https://sheets.googleapis.com/v4/spreadsheets/' + id + '/values:batchGet?' + query, {
    signal: AbortSignal.timeout(9000), redirect: 'error', cache: 'no-store',
    headers: { Authorization: 'Bearer ' + await getToken() },
  });
  if (!res.ok) throw unavailable();
  const { valueRanges } = await res.json();
  if (valueRanges?.length !== 3) throw unavailable();
  return valueRanges.map((range: { values?: (string | number)[][] }) => {
    if (!range.values?.length || range.values.length < 2) throw unavailable();
    const [header, ...rows] = range.values;
    return { cols: header.map(v => ({ label: String(v) })), rows: rows.map(row => ({ c: row.map(v => ({ v })) })) };
  });
}
