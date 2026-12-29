// A lista do relatório contém apenas resumos. Imagens só entram na página
// solicitada pelo visualizador, depois de fixar a seleção.
export const stages = {
  ANTES: 'Antes', DEPOIS: 'Depois', FACHADA: 'Fachada',
  ESTOQUE: 'Estoque', TROCAS: 'Trocas', CHECKOUT: 'Saída',
};
const counts = { ANTES: 'before', ESTOQUE: 'stock', DEPOIS: 'after', TROCAS: 'returns' } as const;
type Stage = keyof typeof stages;
type ExecutionStage = keyof typeof counts;
type Execution = { industry: string } & Partial<Record<typeof counts[ExecutionStage], number>>;
export type Visit = {
  visitId: string; storeId?: string; storeName: string; region?: string; date: string;
  promoterId: string; promoterName: string; photos: number;
  industryPending?: boolean; industryNames?: string[]; industries?: Execution[];
};
export type Selection = {
  store: { id: string; text: string }; promoter: string; industry: string; stage: Stage | '';
};
type Segment = { stage: ExecutionStage; start: number; length: number };
export type PlannedVisit = Visit & { segments?: Segment[]; selectedCount: number | null };
const fold = (value: string) => value.trim().toLocaleLowerCase('pt-BR');
const search = (value: string) => fold(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const shared = (stage: string) => stage === 'FACHADA' || stage === 'CHECKOUT';
const validCount = (n: number) => Number.isSafeInteger(n) && n >= 0;
const pageSize = 4;

export function planGallery(rows: Visit[], filters: Selection) {
  const { store, promoter, stage } = filters;
  const industry = fold(filters.industry);
  const visits: PlannedVisit[] = [];
  let pending = 0;
  for (const row of new Map(rows.map(v => [v.visitId, v])).values()) {
    if (!row.visitId || row.photos === 0 || (promoter && row.promoterId !== promoter)) continue;
    const id = row.storeId || JSON.stringify([row.storeName, row.region]);
    const label = [row.storeName || 'Loja sem nome', row.region].filter(Boolean).join(' · ');
    if (store.id ? id !== store.id : !search(label).includes(search(store.text))) continue;
    if (!industry && !stage) {
      visits.push({ ...row, selectedCount: validCount(row.photos) ? row.photos : null });
      continue;
    }
    const all = row.industries ?? [];
    const matches = industry ? all.filter(item => fold(item.industry) === industry) : all;
    const names = row.industryNames ?? all.map(item => item.industry);
    if (industry && !matches.length && !names.some(name => fold(name) === industry)) {
      if (row.industryPending || !names.length) pending++;
      continue;
    }
    // Somente um pedido explícito de fachada ou saída inclui foto comum da
    // visita quando há uma indústria selecionada. O resumo não conta essas etapas.
    if (shared(stage)) {
      visits.push({ ...row, selectedCount: null });
      continue;
    }
    if (row.industryPending || !matches.length) { pending++; continue; }
    const segments: Segment[] = [];
    let total = 0;
    for (const key of Object.keys(counts) as ExecutionStage[]) {
      if (stage && stage !== key) continue;
      const values = matches.map(item => item[counts[key]]);
      if (!values.every(validCount)) { pending++; total = 0; break; }
      const length = values.reduce((a, b) => a + b, 0);
      if (length) segments.push({ stage: key, start: total, length });
      total += length;
    }
    if (total) visits.push({ ...row, selectedCount: total, segments });
  }
  const total = visits.some(row => row.selectedCount === null)
    ? null : visits.reduce((sum, row) => sum + row.selectedCount, 0);
  return { visits, total, pending };
}

type Photo = { stage: Stage; industry?: string; src: string };
type Page = { visitId: string; photos: Photo[]; total: number };
type Read<T> = (path: string, options: RequestInit & { retries: number; timeoutMs: number }) => Promise<T>;

// O limite cobre também a leitura do corpo e a passagem por visitas vazias.
// A API padrão encerra seu próprio temporizador quando os cabeçalhos chegam.
async function readUntil<T>(read: Read<T>, path: string, signal: AbortSignal, deadline: number) {
  const message = 'A busca demorou demais. Tente novamente.';
  const remaining = deadline - Date.now();
  if (remaining <= 0) throw Error(message);
  const controller = new AbortController();
  const cancel = () => controller.abort();
  signal.addEventListener('abort', cancel, {once:true});
  let timer: ReturnType<typeof setTimeout>;
  try {
    return await Promise.race([
      read(path, { signal: controller.signal, cache: 'no-store', retries: 0, timeoutMs: remaining }),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => {
          reject(Error(message));
          controller.abort();
        }, remaining);
      }),
    ]);
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', cancel);
  }
}

// Os índices do carrossel são por visita. Os índices enviados à API são
// relativos à etapa, inclusive na volta para a etapa anterior.
export async function readGalleryPage(read: Read<Page>, visit: PlannedVisit, filters: Selection,
  index: number, signal: AbortSignal, deadline = Date.now() + 15000) {
  if (signal.aborted) throw new DOMException('Consulta cancelada', 'AbortError');
  const segment = visit.segments?.find(part => index >= part.start && index < part.start + part.length);
  if (visit.segments && !segment) throw Error('Atualize o período para conferir as fotos da visita.');
  const stage = segment?.stage ?? filters.stage;
  const start = segment?.start ?? 0;
  const offset = Math.floor((index - start) / pageSize) * pageSize;
  const query = new URLSearchParams({ gallery: '1', industry: filters.industry, stage,
    offset: String(offset), limit: String(pageSize) });
  const path = '/supervisor/evidence/' + encodeURIComponent(visit.visitId) + '?' + query;
  const page = await readUntil(read, path, signal, deadline);
  if (signal.aborted) throw new DOMException('Consulta cancelada', 'AbortError');
  if (page?.visitId !== visit.visitId || !validCount(page.total) || !Array.isArray(page.photos)
    || page.photos.length !== Math.min(pageSize, Math.max(0, page.total - offset))
    || page.photos.some(photo => !/^data:image\/(jpeg|png|webp);base64,/i.test(photo?.src)
      || !Object.hasOwn(stages, photo.stage) || (stage && photo.stage !== stage)
      || (filters.industry && !(shared(stage) && ['', 'geral'].includes(fold(photo.industry || '')))
        && fold(photo.industry || '') !== fold(filters.industry)))) {
    throw Error('As fotos recebidas não correspondem à seleção. Atualize o período e tente novamente.');
  }
  if (visit.segments?.length > 1 && segment.length !== page.total) {
    throw Error('A quantidade de fotos mudou. Atualize o período para continuar.');
  }
  return {
    offset: start + offset,
    page: { ...page, total: visit.segments?.length > 1 ? visit.selectedCount : page.total },
  };
}

export type Report = {
  from: string; to: string; visits: Visit[]; pendingSummaries: number; pendingIndustryVisits: number;
};
export type ReportReader = Read<Report>;

// O servidor completa um lote de índices a cada leitura do período. Não
// percorrer o histórico inteiro sem progresso nem abrir uma galeria parcial
// como se a contagem fosse definitiva.
export const needsIndex = (report: Report, pending: number) =>
  report.pendingSummaries > 0 || (pending > 0 && report.pendingIndustryVisits > 0);

export async function completeGalleryPlan(read: ReportReader, initial: Report, filters: Selection,
  signal: AbortSignal, publish: (report: Report) => void) {
  const deadline = Date.now() + 15000;
  const { from, to } = initial;
  const path = '/supervisor/reports?' + new URLSearchParams({ from, to });
  let report = initial;
  let plan = planGallery(report.visits.filter(v => v.date >= from && v.date <= to), filters);
  for (let n = 0; n < 6 && needsIndex(report, plan.pending); n++) {
    if (signal.aborted) throw new DOMException('Consulta cancelada', 'AbortError');
    const next = await readUntil(read, path, signal, deadline);
    if (signal.aborted) throw new DOMException('Consulta cancelada', 'AbortError');
    if (next?.from !== from || next?.to !== to || !Array.isArray(next.visits)
      || !validCount(next.pendingSummaries) || !validCount(next.pendingIndustryVisits)) {
      throw Error('O período mudou. Atualize a consulta.');
    }
    const progress = next.pendingSummaries < report.pendingSummaries
      || next.pendingIndustryVisits < report.pendingIndustryVisits;
    report = next;
    publish(report);
    plan = planGallery(report.visits.filter(v => v.date >= from && v.date <= to), filters);
    if (!progress) break;
  }
  return { ...plan, incomplete: needsIndex(report, plan.pending) };
}
