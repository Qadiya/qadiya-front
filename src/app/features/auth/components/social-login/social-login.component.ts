import { ChangeDetectionStrategy, Component, output } from '@angular/core';

export type SocialProvider = 'google' | 'apple';

@Component({
  selector: 'app-social-login',
  templateUrl: './social-login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SocialLoginComponent {
  readonly providerSelect = output<SocialProvider>();
}
