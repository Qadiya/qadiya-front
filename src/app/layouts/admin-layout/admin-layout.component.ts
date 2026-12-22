import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LogoutButtonComponent } from '@shared/components/logout-button/logout-button.component';

@Component({
  selector: 'app-admin-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LogoutButtonComponent],
  templateUrl: './admin-layout.component.html',
})
export class AdminLayoutComponent {
  readonly links = [{ label: 'لوحة التحكم', path: '/admin/dashboard' }];
}
