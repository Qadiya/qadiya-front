import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionPlaceholderComponent } from '@shared/components/section-placeholder/section-placeholder.component';

@Component({
  selector: 'app-clients-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionPlaceholderComponent],
  template: `
    <app-section-placeholder
      title="العملاء"
      subtitle="إدارة ملفات الموكلين وسجلاتهم القانونية والمالية."
      icon="users"
      actionLabel="إضافة عميل"
    />
  `,
})
export class ClientsListPage {}
