import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-lawyer-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './lawyer-layout.component.html',
})
export class LawyerLayoutComponent {
  readonly links = [{ label: 'لوحة التحكم', path: '/lawyer/dashboard' }];
}
