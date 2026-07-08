import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { AppShellService } from '../../core/services/app-shell.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, NgFor, NgIf, MatButtonModule, MatFormFieldModule, MatIconModule, MatInputModule, MatListModule, MatSidenavModule],
  template: `
    <mat-sidenav-container class="shell">
      <mat-sidenav #sidenav mode="side" [opened]="isExpanded" class="sidebar" [class.collapsed]="!isExpanded">
        <div class="sidebar__top">
          <div class="brand" *ngIf="isExpanded">
            <div class="brand-mark">
              <mat-icon>medical_services</mat-icon>
            </div>
            <div>
              <div class="brand-title">ClinicFlow</div>
              <div class="brand-subtitle">Dental OS</div>
            </div>
          </div>
          <div class="brand" *ngIf="!isExpanded">
            <div class="brand-mark">
              <mat-icon>medical_services</mat-icon>
            </div>
          </div>
          <button mat-icon-button class="toggle-btn" (click)="toggleSidebar()">
            <mat-icon>{{ isExpanded ? 'chevron_left' : 'chevron_right' }}</mat-icon>
          </button>
        </div>

        <nav class="sidebar__nav">
          <a
            mat-list-item
            *ngFor="let item of navigationItems"
            [routerLink]="item.route"
            routerLinkActive="active"
            class="nav-item"
          >
            <span class="nav-item__icon"><mat-icon>{{ item.icon }}</mat-icon></span>
            <span *ngIf="isExpanded">{{ item.label }}</span>
          </a>
        </nav>

        <div class="sidebar__footer">
          <div class="user-card">
            <div class="avatar">JD</div>
            <div class="user-meta" *ngIf="isExpanded">
              <div class="user-name">Dr. Jane Doe</div>
              <div class="user-role">Practice Lead</div>
            </div>
          </div>
        </div>
      </mat-sidenav>

      <mat-sidenav-content class="content-area">
        <header class="topbar">
          <div class="topbar__left">
            <button mat-icon-button class="icon-btn" (click)="toggleSidebar()">
              <mat-icon>menu</mat-icon>
            </button>
            <div class="topbar__title">Dental Clinic Management</div>
          </div>

          <div class="topbar__actions">
            <mat-form-field appearance="outline" class="search-field">
              <mat-icon matPrefix>search</mat-icon>
              <input matInput placeholder="Search" />
            </mat-form-field>
            <button mat-icon-button class="icon-btn">
              <mat-icon>notifications</mat-icon>
            </button>
            <div class="topbar__user">
              <div class="avatar">JD</div>
              <span class="topbar__user-name">Jane</span>
            </div>
          </div>
        </header>

        <main class="content">
          <router-outlet></router-outlet>
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styleUrls: ['./admin-layout.component.scss']
})
export class AdminLayoutComponent {
  navigationItems = this.appShell.navigationItems;
  isExpanded = true;

  constructor(private readonly appShell: AppShellService, private readonly router: Router) {}

  toggleSidebar(): void {
    this.isExpanded = !this.isExpanded;
  }
}
