import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AppShellService } from '../../core/services/app-shell.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, NgFor, MatToolbarModule, MatSidenavModule, MatListModule, MatIconModule, MatButtonModule],
  template: `
    <mat-sidenav-container class="shell">
      <mat-sidenav mode="side" opened>
        <div class="brand">ClinicFlow</div>
        <mat-nav-list>
          <a mat-list-item *ngFor="let item of navigationItems" [routerLink]="item.route">
            <mat-icon matListItemIcon>{{ item.icon }}</mat-icon>
            <span matListItemTitle>{{ item.label }}</span>
          </a>
        </mat-nav-list>
      </mat-sidenav>

      <mat-sidenav-content>
        <mat-toolbar color="primary">
          <span>Dental Clinic Management</span>
          <span class="spacer"></span>
          <button mat-button routerLink="/login">Logout</button>
        </mat-toolbar>

        <main class="content">
          <router-outlet></router-outlet>
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [
    `
      .shell { height: 100vh; }
      .brand { padding: 1rem 1.5rem; font-size: 1.25rem; font-weight: 600; }
      .content { padding: 1.5rem; }
      .spacer { flex: 1 1 auto; }
    `
  ]
})
export class AdminLayoutComponent {
  navigationItems = this.appShell.navigationItems;

  constructor(private readonly appShell: AppShellService) {}
}
