import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionPlaceholderComponent } from '@shared/components/section-placeholder/section-placeholder.component';

@Component({
  selector: 'app-finance',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionPlaceholderComponent],
  template: `
    <app-section-placeholder
      title="الماليات"
      subtitle="تتبع الأتعاب، الدفعات، والمصروفات الخاصة بالقضايا."
      icon="wallet"
      actionLabel="إضافة سجل مالي"
    />
  `,
})
export class FinancePage {}
