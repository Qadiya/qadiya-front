import { CaseStatus, Priority } from '@shared/models/status.model';

/** Tailwind classes (design tokens only) for case status badges. */
export const CASE_STATUS_BADGE_CLASS: Record<CaseStatus, string> = {
  ACTIVE: 'bg-primary-main text-white',
  FILED: 'border border-border bg-white text-ink',
  REFERRED: 'bg-secondary-muted text-ink',
  PRE_FILING: 'bg-primary-lighter text-text-muted',
};

/** Arabic labels (i18n-ready: swap this map per language later). */
export const CASE_STATUS_LABEL: Record<CaseStatus, string> = {
  ACTIVE: 'منظورة',
  FILED: 'مرفوعة',
  REFERRED: 'محالة',
  PRE_FILING: 'قبل رفع الدعوى',
};

export const PRIORITY_BADGE_CLASS: Record<Priority, string> = {
  HIGH: 'bg-danger-soft text-danger',
  MEDIUM: 'bg-secondary-light text-primary-main',
  LOW: 'bg-primary-lighter text-primary-dark',
};

export const PRIORITY_LABEL: Record<Priority, string> = {
  HIGH: 'عاجل',
  MEDIUM: 'متوسط',
  LOW: 'عادي',
};
