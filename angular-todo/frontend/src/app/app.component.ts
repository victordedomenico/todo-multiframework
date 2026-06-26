import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav class="navbar navbar-dark mb-4" style="background: linear-gradient(135deg,#dd1b16,#f16529);">
      <div class="container">
        <a class="navbar-brand" routerLink="/tasks">
          <i class="bi bi-check2-square me-2"></i>Todo List
          <span class="badge ms-2 px-2 py-1"
                style="background:#fff;color:#dd1b16;font-size:.65rem;">Angular</span>
        </a>
      </div>
    </nav>
    <router-outlet />
  `,
})
export class AppComponent {}
