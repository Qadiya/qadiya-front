import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionPlaceholderComponent } from '@shared/components/section-placeholder/section-placeholder.component';

@Component({
  selector: 'app-community',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionPlaceholderComponent],
  template: `
    <app-section-placeholder
      title="المجتمع القانوني"
      subtitle="تبادل الخبرات، المنشورات، والنقاشات مع المحامين."
      icon="newspaper"
      actionLabel="إنشاء منشور"
    />
  `,
})
export class CommunityPage {}
