import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionPlaceholderComponent } from '@shared/components/section-placeholder/section-placeholder.component';

@Component({
  selector: 'app-notifications',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionPlaceholderComponent],
  template: `
    <app-section-placeholder
      title="الإشعارات"
      subtitle="تنبيهات الجلسات، الاستشارات، وتحديثات التوثيق."
      icon="bell"
    />
  `,
})
export class NotificationsPage {}
