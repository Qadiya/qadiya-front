import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SectionPlaceholderComponent } from '@shared/components/section-placeholder/section-placeholder.component';

@Component({
  selector: 'app-cases-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [SectionPlaceholderComponent],
  template: `
    <app-section-placeholder
      title="القضايا"
      subtitle="ابحث في ملفات القضايا وتابع حالتها من مكان واحد."
      icon="briefcase"
      actionLabel="قضية جديدة"
    />
  `,
})
export class CasesListPage {}
