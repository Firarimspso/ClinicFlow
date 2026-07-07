import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, MatInputModule, MatFormFieldModule, RouterLink],
  template: `
    <div class="login-view">
      <h2>Welcome to ClinicFlow</h2>
      <p>Sign in to manage your dental clinic operations.</p>
      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Email</mat-label>
        <input matInput placeholder="you@clinicflow.com" />
      </mat-form-field>
      <mat-form-field appearance="outline" class="full-width">
        <mat-label>Password</mat-label>
        <input matInput type="password" />
      </mat-form-field>
      <button mat-flat-button color="primary" routerLink="/dashboard">Continue</button>
    </div>
  `,
  styles: [
    `
      .login-view { display: flex; flex-direction: column; gap: 1rem; }
      .full-width { width: 100%; }
    `
  ]
})
export class LoginComponent {}
