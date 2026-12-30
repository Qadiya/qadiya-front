import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RegisterableRole } from '@core/models';


@Component({
  selector: 'app-role-tabs',
  templateUrl: './role-tabs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoleTabsComponent {

  readonly active = input<RegisterableRole | null>(null);
  readonly roleChange = output<RegisterableRole>();
}
