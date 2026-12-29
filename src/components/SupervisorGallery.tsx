import React from 'react';
import {
  completeGalleryPlan, needsIndex, planGallery, stages,
  type PlannedVisit, type Report, type ReportReader, type Selection, type Visit,
} from '../services/supervisorGallery';

type Criteria = Selection & { promoterName: string };
type Props = {
  visits: Visit[];
  industries: string[];
  initialIndustry: string;
  report: Report;
  read: ReportReader;
  onReport: (report: Report) => void;
  saved: React.MutableRefObject<{ source: string; criteria: Criteria } | null>;
  StoreFilter: React.ComponentType<{ visits: Visit[]; value: Selection['store']; onChange: (value: Selection['store']) => void }>;
  Player: React.ComponentType<{ visits: PlannedVisit[]; filters: Selection }>;
  PhotoIcon: React.ComponentType<{ size: number }>;
};
const blank = (industry = ''): Criteria => ({
  store: { id: '', text: '' }, industry, stage: '', promoter: '', promoterName: '',
});
const compare = (a: string, b: string) => a.localeCompare(b, 'pt-BR', { numeric: true, sensitivity: 'base' });

export function SupervisorGallery({ visits, industries, initialIndustry, saved, StoreFilter, Player, PhotoIcon,
  report, read, onReport }: Props) {
  // O relatório remonta a galeria ao trocar a data. Somente os critérios
  // sobrevivem à troca. Uma nova consulta exige uma nova confirmação.
  const [draft, setDraft] = React.useState<Criteria>(() =>
    saved.current?.source === initialIndustry ? saved.current.criteria : blank(initialIndustry));
  const [applied, setApplied] = React.useState<{ filters: Criteria; visits: PlannedVisit[] } | null>(null);
  const request = React.useRef<AbortController | null>(null);
  const [checking, setChecking] = React.useState(false);
  const [notice, setNotice] = React.useState('');
  React.useLayoutEffect(() => () => request.current?.abort(), []);
  const plan = React.useMemo(() => planGallery(visits, draft), [visits, draft]);
  const incomplete = needsIndex(report, plan.pending);
  function stop() {
    request.current?.abort();
    request.current = null;
    setChecking(false);
    setNotice('');
  }
  async function apply() {
    if (request.current || applied) return;
    if (!incomplete) {
      if (plan.visits.length) setApplied({ filters: draft, visits: plan.visits });
      return;
    }
    const controller = new AbortController();
    request.current = controller;
    setChecking(true);
    setNotice('');
    try {
      const result = await completeGalleryPlan(read, report, draft, controller.signal, onReport);
      if (controller.signal.aborted) return;
      if (result.incomplete) setNotice('A consulta ainda está parcial.');
      else if (result.visits.length) setApplied({ filters: draft, visits: result.visits });
    } catch (error) {
      if (!controller.signal.aborted) setNotice(error instanceof Error ? error.message : 'Falha ao conferir o período.');
    } finally {
      if (!controller.signal.aborted) { request.current = null; setChecking(false); }
    }
  }
  const promoters = new Map(visits.filter(v => v.promoterId).map(v => [v.promoterId, v.promoterName]));
  if (draft.promoter && !promoters.has(draft.promoter)) promoters.set(draft.promoter, draft.promoterName);
  const brands = new Map<string, string>();
  for (const item of [draft.industry, ...industries, ...visits.flatMap(v => v.industryNames ?? [])]) {
    const key = item.trim().toLocaleLowerCase('pt-BR');
    if (key && key !== 'geral' && !brands.has(key)) brands.set(key, item);
  }
  function edit(patch: Partial<Criteria>) {
    const criteria = { ...draft, ...patch };
    stop();
    setApplied(null);
    saved.current = { source: initialIndustry, criteria };
    setDraft(criteria);
  }
  const filtered = draft.store.text || draft.industry || draft.stage || draft.promoter;
  const count = plan.visits.length;
  const label = count === 1 ? '1 visita' : count + ' visitas';
  const summary = !count ? (incomplete ? 'Aguardando classificação' : 'Nenhuma foto disponível para esta seleção.') : plan.total === null
    ? label + ' para consultar' : plan.total.toLocaleString('pt-BR') + (plan.total === 1 ? ' foto' : ' fotos') + ' · ' + label;
  return <section className="pg-gallery" aria-label="Galeria de fotos">
    <form className="mg-panel pg-controls" onSubmit={event => {
      event.preventDefault();
      void apply();
    }}>
      <div className="pg-filters">
        <StoreFilter visits={visits} value={draft.store} onChange={store => edit({ store })} />
        <label>Indústria<select value={draft.industry} onChange={event => edit({ industry: event.target.value })}>
          <option value="">Todas as indústrias</option>
          {[...brands.values()].sort(compare).map(name => <option key={name}>{name}</option>)}
        </select></label>
        <label>Etapa<select value={draft.stage} onChange={event => edit({ stage: event.target.value as Selection['stage'] })}>
          <option value="">Todas as etapas</option>
          {Object.entries(stages).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select></label>
        <label>Promotor<select value={draft.promoter} onChange={event => edit({
          promoter: event.target.value, promoterName: promoters.get(event.target.value) ?? '',
        })}>
          <option value="">Todos os promotores</option>
          {[...promoters].sort((a, b) => compare(a[1], b[1])).map(([id, name]) => <option key={id} value={id}>{name}</option>)}
        </select></label>
      </div>
      {draft.industry && !draft.stage && <small>Para ver a fachada ou a saída da loja, escolha a etapa.</small>}
      {plan.pending > 0 && <p className="mg-callout" role="status">
        {incomplete ? (plan.pending === 1 ? 'Falta classificar 1 visita.' : 'Falta classificar ' + plan.pending + ' visitas.')
          : (plan.pending === 1 ? '1 visita sem classificação ficou fora do filtro.' : plan.pending + ' visitas sem classificação ficaram fora do filtro.')}
      </p>}
      {notice && <p className="mg-callout" role="alert">{notice}</p>}
      <div className="pg-actions">
        <span role="status">{checking ? 'Conferindo filtros…' : incomplete && count ? 'Parcial · ' + summary : summary}</span>
        {filtered && <button type="button" className="mg-link" onClick={() => edit(blank())}>Limpar filtros</button>}
        {notice && count > 0 && !applied && <button type="button" className="mg-btn"
          onClick={() => setApplied({ filters: draft, visits: plan.visits })}>Ver confirmadas</button>}
        {checking ? <button key="stop" type="button" className="mg-btn" onClick={stop}>Cancelar</button> : applied
          ? <button key="close" type="button" className="mg-btn" onClick={() => setApplied(null)}>Fechar fotos</button>
          : <button key="view" type="submit" className="mg-btn pg-primary" disabled={!count && !incomplete}>
            <PhotoIcon size={18} />{notice ? 'Continuar busca' : filtered ? 'Aplicar e ver fotos' : 'Ver fotos'}
          </button>}
      </div>
    </form>
    {applied && <Player visits={applied.visits} filters={applied.filters} />}
  </section>;
}
