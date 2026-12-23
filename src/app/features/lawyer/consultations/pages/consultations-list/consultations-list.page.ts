import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionPlaceholderComponent } from '@shared/components/section-placeholder/section-placeholder.component';

@Component({
  selector: 'app-consultations-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionPlaceholderComponent],
  template: `
    <app-section-placeholder
      title="الاستشارات"
      subtitle="إدارة خدمات الاستشارات، المواعيد المتاحة، ومحادثات العملاء."
      icon="message"
    />
  `,
})
export class ConsultationsListPage {}
