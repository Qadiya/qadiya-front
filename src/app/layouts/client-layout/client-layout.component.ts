import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { LogoutButtonComponent } from '@shared/components/logout-button/logout-button.component';

@Component({
  selector: 'app-client-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LogoutButtonComponent],
  templateUrl: './client-layout.component.html',
})
export class ClientLayoutComponent {
  readonly links = [{ label: 'الرئيسية', path: '/client/home' }];
}
