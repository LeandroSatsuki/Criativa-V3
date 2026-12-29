// Business day in America/Sao_Paulo. Past drafts keep the original schedule.
export const CHECKOUT_HOUR = 21;
export const checkoutHourForDay = (day: string) => day < '2026-12-28' ? 18 : CHECKOUT_HOUR;
export const timelineHours = [8, 10, 12, 14, 16, 18, 20, CHECKOUT_HOUR];
export const hourLabel = (hour: number) => String(hour).padStart(2, '0') + ':00';
