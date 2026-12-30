import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionPlaceholderComponent } from '@shared/components/section-placeholder/section-placeholder.component';

@Component({
  selector: 'app-team',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionPlaceholderComponent],
  template: `
    <app-section-placeholder
      title="الفريق والمتدربون"
      subtitle="إدارة أعضاء المكتب، الدعوات، وصلاحيات الوصول."
      icon="team"
      actionLabel="دعوة عضو"
    />
  `,
})
export class TeamPage {}
