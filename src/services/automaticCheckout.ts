import type { VisitState } from '../types';
import { hasStartedVisit } from './visitLifecycle.ts';
import { checkoutHourForDay, hourLabel } from './visitHours.ts';

const deadlineOn = (day: string) => new Date(`${day}T${hourLabel(checkoutHourForDay(day))}:00-03:00`);

export const getCheckoutDeadline = (checkInTime: string | null) => {
  if (!checkInTime) return null;
  const timestamp = /(?:Z|[+-]\d{2}:?\d{2})$/i.test(checkInTime) ? checkInTime : `${checkInTime}-03:00`;
  const startedAt = new Date(timestamp);
  if (!Number.isFinite(startedAt.getTime())) return null;
  const day = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(startedAt);
  const deadline = deadlineOn(day);
  // An exceptional visit started after the cutoff belongs to the next closing cycle.
  if (startedAt.getTime() <= deadline.getTime()) return deadline;
  const nextDay = new Date(Date.parse(day + 'T00:00:00Z') + 86_400_000).toISOString().slice(0, 10);
  return deadlineOn(nextDay);
};

export const buildAutomaticCheckout = (state: VisitState, now = new Date()): VisitState | null => {
  if (state.user?.role !== 'FIELD_OPS' || !state.visitId || !state.currentStoreId
    || !hasStartedVisit(state) || state.checkOutTime) return null;
  const deadline = getCheckoutDeadline(state.checkInTime);
  if (!deadline || now.getTime() < deadline.getTime()) return null;
  return {
    ...state,
    checkOutTime: deadline.toISOString(),
    automaticCheckout: {
      reason: 'end_of_day',
      scheduledAt: deadline.toISOString(),
      recordedAt: now.toISOString(),
    },
  };
};
