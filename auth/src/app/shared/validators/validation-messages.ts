import { AbstractControl } from '@angular/forms';

export const VALIDATION_MESSAGES_AR: Record<string, string> = {
  required: 'هذا الحقل مطلوب',
  email: 'البريد الإلكتروني غير صحيح',
  egyptianMobile: 'رقم الموبايل غير صحيح (مثال: 01012345678)',
  emailOrMobile: 'أدخل بريدًا إلكترونيًا أو رقم موبايل صحيح',
  weakPassword: 'كلمة المرور ضعيفة: 8 أحرف على الأقل، وتحتوي حرفًا كبيرًا وصغيرًا ورقمًا',
  passwordMismatch: 'كلمتا المرور غير متطابقتين',
  minlength: 'القيمة أقصر من المطلوب',
  fileType: 'نوع الملف غير مدعوم',
  fileSize: 'حجم الملف أكبر من الحد المسموح (20MB)',
};


export function getFirstError(control: AbstractControl | null): string | null {
  if (!control || !control.invalid || !(control.touched || control.dirty)) return null;
  const key = Object.keys(control.errors ?? {})[0];
  return key ? (VALIDATION_MESSAGES_AR[key] ?? 'قيمة غير صحيحة') : null;
}
