import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AUTH_ROUTES_PATHS } from '@core/constants/routes.constants';
import { RegisterableRole } from '@core/models';

@Component({
  selector: 'app-role-tabs',
  imports: [RouterLink],
  templateUrl: './role-tabs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RoleTabsComponent {
  readonly active = input.required<RegisterableRole>();
  protected readonly paths = AUTH_ROUTES_PATHS;
}
