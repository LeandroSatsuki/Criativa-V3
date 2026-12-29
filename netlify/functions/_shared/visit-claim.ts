import type { VisitRecord } from './visits.ts';
import { getBrasiliaISO } from './time.ts';

type Version = { record: VisitRecord; etag?: string };
export type VisitClaimStore = {
  read: (visitId: string) => Promise<Version | null>;
  write: (record: VisitRecord, etag?: string) => Promise<boolean>;
  index: (record: VisitRecord) => Promise<void>;
};

export const isAnalysisDraft = (v: VisitRecord) => v.syncStatus === 'pendente'
  && !v.syncError && !v.sourceUploadId && !v.makeResponse && !!v.payload?.aiResults
  && !v.payload.checkInTime && !v.payload.checkOutTime && !v.payload.photos
  && !v.payload.industryExecutions && !v.payload.driveSync && !v.payload.googleSync;

// Only an empty analysis draft may be promoted. The upload and its recovery
// compete for the same key, never for two independent locks.
export async function claimVisit(store: VisitClaimStore, payload: any, uploadId?: string, analysisOnly = false) {
  const visitId = payload.visitId;
  for (let attempt = 0; attempt < 3; attempt++) {
    const current = await store.read(visitId);
    const previous = current?.record;
    if (previous) {
      if (previous.visitId !== visitId || !payload.user?.id ||
          String(previous.payload?.user?.id) !== String(payload.user.id)) return { kind: 'conflict' } as const;
      if (!isAnalysisDraft(previous)) {
        if ((uploadId && previous.sourceUploadId && previous.sourceUploadId !== uploadId)
          || (payload.checkInTime && previous.payload?.checkInTime && previous.payload.checkInTime !== payload.checkInTime)
          || (payload.currentStoreId && previous.payload?.currentStoreId && String(payload.currentStoreId) !== String(previous.payload.currentStoreId))) {
          return { kind: 'conflict' } as const;
        }
        return { kind: 'existing', record: previous } as const;
      }
      if (!current?.etag) return { kind: 'conflict' } as const;
    }
    const now = getBrasiliaISO();
    const record: VisitRecord = {
      visitId, createdAt: previous?.createdAt || now, updatedAt: now,
      syncStatus: 'pendente', syncError: null, makeResponse: null,
      ...(uploadId ? { sourceUploadId: uploadId } : {}),
      payload: { ...previous?.payload, ...payload, updatedAt: now },
    };
    if (analysisOnly && !isAnalysisDraft(record)) return { kind: 'conflict' } as const;
    if (await store.write(record, current?.etag)) {
      await store.index(record);
      return { kind: 'created', record } as const;
    }
  }
  return { kind: 'conflict' } as const;
}
