import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent, IconName } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-section-placeholder',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IconComponent],
  template: `
    <div class="mx-auto max-w-7xl space-y-6">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 class="text-2xl font-bold text-primary-main sm:text-3xl">{{ title() }}</h1>
          <p class="mt-1 text-sm text-text-muted">{{ subtitle() }}</p>
        </div>

        @if (actionLabel()) {
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-lg bg-primary-main px-4 py-2.5 text-sm font-semibold text-secondary-gold transition hover:bg-primary-dark"
          >
            <app-icon name="plus" class="h-4 w-4" />
            <span>{{ actionLabel() }}</span>
          </button>
        }
      </div>

      <div class="rounded-xl border border-border bg-white p-10 text-center">
        <span class="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-lighter text-primary-main">
          <app-icon [name]="icon()" class="h-7 w-7" />
        </span>
        <h2 class="mt-4 text-lg font-bold text-primary-main">{{ title() }}</h2>
        <p class="mx-auto mt-1.5 max-w-md text-sm text-text-muted">
          هذه الصفحة مجهزة ضمن الهيكل المعماري وجاهزة لتنفيذ التصميم والربط مع البيانات في المرحلة التالية.
        </p>
      </div>
    </div>
  `,
})
export class SectionPlaceholderComponent {
  readonly title = input.required<string>();
  readonly subtitle = input.required<string>();
  readonly icon = input<IconName>('file-text');
  readonly actionLabel = input<string>();
}
