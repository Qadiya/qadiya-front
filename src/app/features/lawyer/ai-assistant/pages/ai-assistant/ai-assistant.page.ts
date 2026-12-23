import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionPlaceholderComponent } from '@shared/components/section-placeholder/section-placeholder.component';

@Component({
  selector: 'app-ai-assistant',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionPlaceholderComponent],
  template: `
    <app-section-placeholder
      title="المساعد القانوني الذكي"
      subtitle="البحث في القوانين والأحكام ومستندات القضايا بالذكاء الاصطناعي."
      icon="sparkles"
      actionLabel="محادثة جديدة"
    />
  `,
})
export class AiAssistantPage {}
