import { Component, input, model, signal } from '@angular/core';

const MAX_SIZE_MB = 20;
const ALLOWED_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
  'image/jpeg',
  'image/png',
];
const ALLOWED_EXTENSIONS = ['.pdf', '.docx', '.txt', '.jpg', '.jpeg', '.png'];


@Component({
  selector: 'app-file-upload',
  templateUrl: './file-upload.component.html',
})
export class FileUploadComponent {
  readonly label = input('رفع ملف');
  readonly inputId = input('file-upload');
  readonly file = model<File | null>(null);

  readonly externalError = input<string | null>(null);

  protected readonly accept = '.pdf,.docx,.txt,.jpg,.jpeg,.png';
  protected readonly ownError = signal<string | null>(null);

  protected onChange(event: Event): void {
    const el = event.target as HTMLInputElement;
    const picked = el.files?.[0] ?? null;
    el.value = '';
    if (!picked) return;

    const ext = picked.name.includes('.') ? picked.name.slice(picked.name.lastIndexOf('.')).toLowerCase() : '';
    const isAllowedType = picked.type ? ALLOWED_TYPES.includes(picked.type) : ALLOWED_EXTENSIONS.includes(ext);

    if (!isAllowedType || !ALLOWED_EXTENSIONS.includes(ext)) {
      this.ownError.set('نوع الملف غير مدعوم (PDF أو DOCX أو TXT أو JPG أو PNG فقط)');
      return;
    }
    if (picked.size > MAX_SIZE_MB * 1024 * 1024) {
      this.ownError.set(`حجم الملف أكبر من الحد المسموح (${MAX_SIZE_MB}MB)`);
      return;
    }
    this.ownError.set(null);
    this.file.set(picked);
  }

  protected remove(): void {
    this.file.set(null);
    this.ownError.set(null);
  }
}
