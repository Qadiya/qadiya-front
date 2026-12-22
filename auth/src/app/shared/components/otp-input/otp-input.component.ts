import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  computed,
  input,
  model,
  signal,
  viewChildren,
} from '@angular/core';


@Component({
  selector: 'app-otp-input',
  templateUrl: './otp-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OtpInputComponent {
  readonly length = input(4);
  readonly disabled = input(false);
  readonly value = model('');

  private readonly digits = signal<string[]>([]);
  protected readonly cells = computed(() =>
    Array.from({ length: this.length() }, (_, i) => this.digits()[i] ?? ''),
  );
  private readonly boxes = viewChildren<ElementRef<HTMLInputElement>>('box');

  constructor() {
    afterNextRender(() => this.focusBox(0));
  }

  protected onInput(index: number, event: Event): void {
    const el = event.target as HTMLInputElement;
    const typed = el.value.replace(/\D/g, '');

    if (!typed) {
      this.setCell(index, '');
      el.value = '';
      return;
    }
    this.fillFrom(index, typed);
    el.value = this.cells()[index];
  }

  protected onKeydown(index: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace' && !this.cells()[index] && index > 0) {
      event.preventDefault();
      this.setCell(index - 1, '');
      this.focusBox(index - 1);
    }
  }

  protected onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const text = event.clipboardData?.getData('text') ?? '';
    const pasted = text.replace(/\D/g, '');
    if (pasted) this.fillFrom(0, pasted);
  }

  private fillFrom(start: number, chars: string): void {
    const next = [...this.cells()];
    let i = start;
    for (const ch of chars) {
      if (i >= this.length()) break;
      next[i++] = ch;
    }
    this.digits.set(next);
    this.value.set(next.join(''));
    this.focusBox(Math.min(i, this.length() - 1));
  }

  private setCell(index: number, char: string): void {
    const next = [...this.cells()];
    next[index] = char;
    this.digits.set(next);
    this.value.set(next.join(''));
  }

  private focusBox(index: number): void {
    this.boxes()[index]?.nativeElement.focus();
  }
}
