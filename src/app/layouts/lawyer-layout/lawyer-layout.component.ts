import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LogoutButtonComponent } from '@shared/components/logout-button/logout-button.component';

@Component({
  selector: 'app-lawyer-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LogoutButtonComponent],
  templateUrl: './lawyer-layout.component.html',
})
export class LawyerLayoutComponent {
  readonly links = [{ label: 'لوحة التحكم', path: '/lawyer/dashboard' }];
}
