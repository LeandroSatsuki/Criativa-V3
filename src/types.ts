export const STORAGE_KEY = 'criativa_v5_state';

export enum SectionId {
  Dashboard = 'DASHBOARD',
  CheckIn = 'CHECKIN',
  Facade = 'FACHADA',
  Antes = 'ANTES',
  Estoque = 'ESTOQUE',
  Depois = 'DEPOIS',
  Trocas = 'TROCAS',
  CheckOut = 'CHECKOUT',
  Sync = 'SINCRONIZACAO',
  Supervisor = 'SUPERVISOR'
}

export type Role = 'FIELD_OPS' | 'SUPERVISOR';

export interface User {
  id: string;
  name: string;
  role: Role;
  region?: string;
  storeResponsible?: string;
  user: string;
}

export type Industry = string;

export interface IndustryExecution {
  industry: Industry;
  status?: 'aberto' | 'concluido';
  tasks: Record<string, boolean>;
  photos: Record<string, string[]>;
  stockQuantities: Record<string, string>;
  aiResults: Record<string, any>;
  hasReturns: boolean | null;
  openedAt?: string;
  completedAt?: string | null;
}

export interface VisitState {
  user: User | null;
  draftOwnerId?: string | null;
  visitId?: string | null;
  currentStore: string;
  currentStoreId: string;
  step: SectionId;
  checkInDone: boolean;
  checkInTime: string | null;
  checkOutTime: string | null;
  automaticCheckout?: {
    reason: 'end_of_day';
    scheduledAt: string;
    recordedAt: string;
  };
  syncStatus?: 'pendente' | 'enviando' | 'enviado' | 'erro' | 'reenviar' | null;
  syncError?: string | null;
  selectedIndustry: Industry | null;
  tasks: Record<string, boolean>;
  photos: Record<string, string[]>;
  stockQuantities: Record<string, string>;
  aiResults: Record<string, any>;
  hasReturns: boolean | null;
  returnsPhotosByIndustry?: Record<string, string[]>;
  industryExecutions?: Record<string, IndustryExecution>;
  availableStores: any[];
  industries: string[];
}

export interface SupervisorTimelinePoint {
  time: string;
  totalVisits: number;
  completedVisits: number;
  pendingSyncVisits: number;
}

export interface SupervisorPromoterOverview {
  id: string;
  name: string;
  user: string;
  region: string;
  phone: string;
  registered: boolean;
  activeToday: boolean;
  hasRouteToday: boolean;
  registrationStatus: 'ATIVO' | 'INATIVO';
  status: 'CONCLUÍDO' | 'EM ANDAMENTO' | 'PENDENTE' | 'SEM ATIVIDADE' | 'INATIVO';
  online: boolean;
  progress: number;
  store: string;
  lastSync: string;
  visits: {
    completed: number;
    total: number;
  };
  todayVisits: {
    completed: number;
    pending: number;
    total: number;
    recorded: number;
    extra: number;
    duplicates: number;
  };
  pendingSyncVisits: number;
  lastVisitId: string | null;
}

export interface SupervisorDashboardSummary {
  totalPromoters: number;
  activePromoters: number;
  inactivePromoters: number;
  onlinePromoters: number;
  offlinePromoters: number;
  onRoutePromoters: number;
  activeTodayPromoters: number;
  inProgressPromoters: number;
  completedPromoters: number;
  pendingPromoters: number;
  pendingSyncVisits: number;
  pendingSyncPromoters: number;
  totalVisits: number;
  completedVisits: number;
  pendingVisits: number;
  recordedVisits: number;
  extraVisits: number;
  duplicateVisits: number;
  averageVisitTime: string;
  lastUpdated: string;
}

export interface SupervisorDashboardResponse {
  summary: SupervisorDashboardSummary;
  timeline: SupervisorTimelinePoint[];
  promoters: SupervisorPromoterOverview[];
  lastUpdated: string;
  selectedDate?: string;
  historical?: boolean;
}

export interface SupervisorPromoterDetailRouteItem {
  automaticCheckout?: boolean;
  automaticCheckoutTime?: string;
  id: string;
  visitId: string;
  name: string;
  time: string;
  date: string;
  status: 'CONCLUÍDO' | 'EM ANDAMENTO' | 'PENDENTE';
  tasks: number;
  photos: number;
  syncStatus: 'pendente' | 'enviando' | 'enviado' | 'erro' | 'reenviar';
  duration?: string;
}

export interface SupervisorPlannedStop {
  id: string;
  name: string;
  status: 'CONCLUÍDO' | 'PENDENTE' | 'SEM REGISTRO';
  visits: number;
  duration: string;
}

export interface SupervisorPromoterDetailResponse {
  profile: {
    id: string;
    name: string;
    user: string;
    region: string;
    phone: string;
    registered: boolean;
    registrationStatus: 'ATIVO' | 'INATIVO';
  };
  metrics: {
    efficiency: string;
    workingTime: string;
    completedVisits: number;
    totalVisits: number;
    pendingSyncVisits: number;
    averageDuration: string;
  };
  route: SupervisorPromoterDetailRouteItem[];
  plannedRoute?: SupervisorPlannedStop[];
}
