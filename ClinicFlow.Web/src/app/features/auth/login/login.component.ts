import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatButtonModule, MatCheckboxModule, MatFormFieldModule, MatIconModule, MatInputModule, RouterLink],
  template: `
    <div class="login-shell">
      <section class="login-panel">
        <div class="login-card">
          <div class="brand">
            <div class="brand-mark">
              <mat-icon>medical_services</mat-icon>
            </div>
            <div class="brand-title">ClinicFlow</div>
          </div>

          <h1 class="login-title">Welcome back</h1>
          <p class="login-subtitle">Modern Dental Clinic Management</p>

          <div class="form-stack">
            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Email</mat-label>
              <input matInput type="email" placeholder="you@clinicflow.com" />
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Password</mat-label>
              <input matInput type="password" placeholder="Enter your password" />
            </mat-form-field>

            <div class="form-options">
              <mat-checkbox class="remember-me">Remember me</mat-checkbox>
              <a class="forgot-link" routerLink="/login">Forgot password?</a>
            </div>

            <button mat-flat-button color="primary" class="primary-button" routerLink="/dashboard">
              Sign in
            </button>
          </div>

          <div class="footer-note">© ClinicFlow 2026</div>
        </div>
      </section>

      <aside class="illustration-panel">
        <div class="illustration-card">
          <div class="illustration-badge">
            <mat-icon>verified</mat-icon>
            Premium operations suite
          </div>
          <h2 class="illustration-title">Designed for modern dental teams</h2>
          <p class="illustration-copy">
            Coordinate care, appointments, and patient journeys from one elegant workspace.
          </p>

          <div class="illustration-graphic">
            <svg width="320" height="190" viewBox="0 0 320 190" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="44" y="38" width="232" height="118" rx="22" fill="white" />
              <rect x="64" y="58" width="84" height="12" rx="6" fill="#2563EB" fill-opacity="0.18" />
              <rect x="64" y="84" width="140" height="10" rx="5" fill="#D1FAE5" />
              <rect x="64" y="104" width="112" height="10" rx="5" fill="#DBEAFE" />
              <path d="M214 88C225.5 68.5 245 63 257 71C269 79 269.5 98.5 257.5 111C245.5 123.5 224.5 123 214 106C206 94.5 206 93.5 214 88Z" fill="#2563EB" fill-opacity="0.16" />
              <path d="M221 89C231 72.5 247 71 257 79C267 87 266.5 104 256.5 114C246.5 124 229 120.5 221 105C215.5 95.5 215.5 93.5 221 89Z" fill="#22C55E" fill-opacity="0.16" />
              <circle cx="242" cy="101" r="18" fill="#FFFFFF" />
              <path d="M242 88C247.5 88 252 92.4 252 98V104H232V98C232 92.4 236.5 88 242 88Z" fill="#2563EB" />
              <path d="M236 110H248V118H236V110Z" fill="#22C55E" />
            </svg>
          </div>

          <div class="stat-row">
            <div class="stat-pill">
              <strong>24/7</strong>
              <span>Care coordination</span>
            </div>
            <div class="stat-pill">
              <strong>98.4%</strong>
              <span>Clinic readiness</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  `,
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {}
