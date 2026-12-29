import { RegistryError, type Plan, type Repo, type Snapshot, type Table } from './registry.ts';

const REVISION = 'CRIATIVA_REVISAO';
const tabs = ['PROMOTORES', 'CADASTRO_LOJAS', 'CADASTROS_LOG'];
export const registryLogHeader = ['Revisão','Data','Autor','Pedido','Operação','ID','Campos','Antes','Depois','Assinatura do pedido'];

type Value = { stringValue?: string; numberValue?: number; boolValue?: boolean; formulaValue?: string };
type Sheet = {
  properties: { sheetId: number; title: string };
  data?: { rowData?: { values?: { userEnteredValue?: Value }[] }[] }[];
};
type SheetsResponse = {
  namedRanges?: { name: string; namedRangeId: string; range: { sheetId: number } }[];
  sheets: Sheet[];
};

function table(sheets: Sheet[], title: string): Table {
  const sheet = sheets.find(s => s.properties.title === title);
  if (!sheet?.data?.[0]?.rowData?.length) throw new RegistryError('Aba incompleta. Confira a planilha.', 409);
  const rows = sheet.data[0].rowData.map(r => (r.values ?? []).map(c => {
    const v = c.userEnteredValue;
    if (v?.formulaValue) throw new RegistryError('Campo calculado na área de cadastro. Confira a planilha.', 409);
    return v?.numberValue ?? v?.stringValue ?? v?.boolValue ?? '';
  }));
  while (rows.length && !rows.at(-1)!.some(v => v !== '')) rows.pop();
  return { rows, sheetId: sheet.properties.sheetId };
}

function parseSnapshot(data: SheetsResponse): Snapshot {
  const log = table(data.sheets, tabs[2]);
  const marker = data.namedRanges?.find(r => r.name === REVISION);
  if (!marker?.namedRangeId || marker.range.sheetId !== log.sheetId
    || !registryLogHeader.every((name, i) => log.rows[0]?.[i] === name)) {
    throw new RegistryError('Versão ou histórico não configurado. Edição indisponível.', 409);
  }
  return { people: table(data.sheets, tabs[0]), stores: table(data.sheets, tabs[1]),
    log, revision: marker.namedRangeId };
}

const cell = (value: string | number | boolean) => ({
  userEnteredValue: typeof value === 'number' ? { numberValue: value }
    : typeof value === 'boolean' ? { boolValue: value } : { stringValue: value },
});

// A troca do intervalo nomeado e as células pertencem ao mesmo batchUpdate.
// Duas gravações da mesma revisão não podem apagar o mesmo ID de intervalo.
export function registryBatch(plan: Plan, logId: number) {
  return { requests: [
    { deleteNamedRange: { namedRangeId: plan.revision } },
    { addNamedRange: { namedRange: { name: REVISION, range: {
      sheetId: logId, startRowIndex: 0, endRowIndex: 1, startColumnIndex: 0, endColumnIndex: 1,
    } } } },
    ...plan.changes.map(c => ({ updateCells: {
      start: { sheetId: c.sheetId, rowIndex: c.row, columnIndex: c.col },
      fields: 'userEnteredValue', rows: [{ values: [cell(c.value)] }],
    } })),
    { appendCells: { sheetId: logId, fields: 'userEnteredValue', rows: [{ values: plan.log.map(cell) }] } },
  ] };
}

export function sheetsRegistry(id: string, getToken: () => Promise<string>): Repo {
  if (!/^[A-Za-z0-9_-]{25,100}$/.test(id)) throw new RegistryError('Planilha não configurada.', 503);
  const url = 'https://sheets.googleapis.com/v4/spreadsheets/' + id;
  const call = async (suffix: string, body?: unknown) => {
    const token = await getToken();
    if (!token) throw new RegistryError('Acesso da Gestão indisponível.', 503);
    const response = await fetch(url + suffix, {
      method: body ? 'POST' : 'GET', cache: 'no-store', redirect: 'error', signal: AbortSignal.timeout(7500),
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    });
    if (!response.ok) throw new RegistryError('Não foi possível acessar a planilha de cadastros.', 503);
    return response.json();
  };
  const params = new URLSearchParams({
    fields: 'namedRanges(name,namedRangeId,range(sheetId)),sheets(properties(sheetId,title),data(rowData(values(userEnteredValue))))',
  });
  // Uma leitura consistente. Nada de fotos, abas de visitas ou relatórios.
  for (const range of ['PROMOTORES!A:AZ','CADASTRO_LOJAS!A:AZ','CADASTROS_LOG!A:J']) params.append('ranges', range);
  let last: Snapshot | undefined;
  return {
    async read() {
      last = parseSnapshot(await call('?' + params));
      return last;
    },
    async commit(plan) {
      if (!last || last.revision !== plan.revision) throw new RegistryError('Atualize os cadastros.', 409);
      await call(':batchUpdate', registryBatch(plan, last.log.sheetId));
    },
  };
}
