import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionPlaceholderComponent } from '@shared/components/section-placeholder/section-placeholder.component';

@Component({
  selector: 'app-calendar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionPlaceholderComponent],
  template: `
    <app-section-placeholder
      title="الأجندة والتقويم"
      subtitle="متابعة الجلسات، المواعيد، والمهام اليومية."
      icon="calendar"
      actionLabel="موعد أو مهمة جديدة"
    />
  `,
})
export class CalendarPage {}
