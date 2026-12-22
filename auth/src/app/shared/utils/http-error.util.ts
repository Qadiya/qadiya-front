import { HttpErrorResponse } from '@angular/common/http';


export function getApiErrorMessage(err: unknown, fallback = 'حدث خطأ غير متوقع، حاول مرة أخرى.'): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) return 'تعذّر الاتصال بالخادم. تأكد من الإنترنت.';
    const msg = (err.error as { message?: unknown } | null)?.message;
    if (typeof msg === 'string' && msg.trim()) return msg;
  }
  return fallback;
}
