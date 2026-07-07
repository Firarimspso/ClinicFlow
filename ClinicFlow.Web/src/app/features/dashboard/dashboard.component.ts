import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { RouterLink } from '@angular/router';
import { StatCardComponent } from './components/stat-card/stat-card.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NgFor, MatButtonModule, MatCardModule, MatIconModule, MatTableModule, RouterLink, StatCardComponent],
  template: `
    <section class="dashboard-shell">
      <header class="hero-row">
        <div>
          <p class="eyebrow">Operations overview</p>
          <h1 class="page-title">ClinicFlow at a glance</h1>
        </div>
        <button mat-flat-button color="primary" class="hero-action" routerLink="/appointments">
          <mat-icon>add</mat-icon>
          New appointment
        </button>
      </header>

      <div class="stats-grid">
        <app-stat-card
          title="Today's Appointments"
          value="18"
          detail="8 confirmed • 10 pending"
          icon="event_available"
          accent="linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)"
        ></app-stat-card>
        <app-stat-card
          title="Total Patients"
          value="1,248"
          detail="+12% this month"
          icon="groups"
          accent="linear-gradient(135deg, #dcfce7 0%, #f0fdf4 100%)"
        ></app-stat-card>
        <app-stat-card
          title="Doctors Available"
          value="6"
          detail="3 on-site • 3 remote"
          icon="medical_services"
          accent="linear-gradient(135deg, #fef3c7 0%, #fffbeb 100%)"
        ></app-stat-card>
        <app-stat-card
          title="Revenue"
          value="$24.8k"
          detail="Placeholder forecast"
          icon="payments"
          accent="linear-gradient(135deg, #ede9fe 0%, #f5f3ff 100%)"
        ></app-stat-card>
      </div>

      <div class="content-grid">
        <mat-card class="panel-card appointments-panel" appearance="outlined">
          <div class="panel-header">
            <div>
              <h2>Upcoming appointments</h2>
              <p>Priority schedule for the next 24 hours</p>
            </div>
            <a routerLink="/appointments" class="panel-link">View all</a>
          </div>

          <table mat-table [dataSource]="appointments" class="appointments-table">
            <ng-container matColumnDef="patient">
              <th mat-header-cell *matHeaderCellDef>Patient</th>
              <td mat-cell *matCellDef="let item">{{ item.patient }}</td>
            </ng-container>
            <ng-container matColumnDef="doctor">
              <th mat-header-cell *matHeaderCellDef>Doctor</th>
              <td mat-cell *matCellDef="let item">{{ item.doctor }}</td>
            </ng-container>
            <ng-container matColumnDef="time">
              <th mat-header-cell *matHeaderCellDef>Time</th>
              <td mat-cell *matCellDef="let item">{{ item.time }}</td>
            </ng-container>
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef>Status</th>
              <td mat-cell *matCellDef="let item">
                <span class="status-pill" [class.confirmed]="item.status === 'Confirmed'">
                  {{ item.status }}
                </span>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </mat-card>

        <div class="side-stack">
          <mat-card class="panel-card" appearance="outlined">
            <div class="panel-header">
              <div>
                <h2>Quick actions</h2>
                <p>Common tasks for the day</p>
              </div>
            </div>
            <div class="actions-list">
              <button mat-stroked-button color="primary" routerLink="/patients">
                <mat-icon>person_add</mat-icon>
                Add Patient
              </button>
              <button mat-stroked-button color="primary" routerLink="/appointments">
                <mat-icon>calendar_today</mat-icon>
                New Appointment
              </button>
              <button mat-stroked-button color="primary" routerLink="/doctors">
                <mat-icon>add_circle_outline</mat-icon>
                Add Doctor
              </button>
            </div>
          </mat-card>

          <mat-card class="panel-card" appearance="outlined">
            <div class="panel-header">
              <div>
                <h2>Recent activity</h2>
                <p>Latest operational updates</p>
              </div>
            </div>
            <div class="timeline">
              <div class="timeline-item" *ngFor="let activity of activities">
                <div class="timeline-dot"></div>
                <div>
                  <p class="timeline-title">{{ activity.title }}</p>
                  <p class="timeline-meta">{{ activity.time }}</p>
                </div>
              </div>
            </div>
          </mat-card>
        </div>
      </div>
    </section>
  `,
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  displayedColumns = ['patient', 'doctor', 'time', 'status'];

  appointments = [
    { patient: 'Alicia Chen', doctor: 'Dr. Rivera', time: '09:30', status: 'Confirmed' },
    { patient: 'Marcus Lee', doctor: 'Dr. Patel', time: '11:00', status: 'Pending' },
    { patient: 'Sophia Nguyen', doctor: 'Dr. Kim', time: '13:15', status: 'Confirmed' }
  ];

  activities = [
    { title: 'New treatment plan uploaded', time: '8 min ago' },
    { title: 'Appointment reminder sent', time: '22 min ago' },
    { title: 'Patient profile updated', time: '1 hr ago' }
  ];
}
