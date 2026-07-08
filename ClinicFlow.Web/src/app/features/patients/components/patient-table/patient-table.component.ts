import { Component, Input, Output, EventEmitter, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatSortModule, MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

export interface PatientRow {
  id: number;
  name: string;
  phone: string;
  email: string;
  doctor: string;
  lastVisit: string;
  status: 'Active' | 'Inactive' | 'Pending';
}

@Component({
  selector: 'app-patient-table',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule, MatTableModule, MatChipsModule, MatSortModule],
  template: `
    <div class="table-shell">
      <table mat-table [dataSource]="dataSource" matSort (matSortChange)="handleSort($event)" class="patient-table" *ngIf="dataSource.data.length; else emptyState">
        <ng-container matColumnDef="avatar">
          <th mat-header-cell *matHeaderCellDef></th>
          <td mat-cell *matCellDef="let row">
            <div class="avatar">{{ row.name.charAt(0) }}</div>
          </td>
        </ng-container>

        <ng-container matColumnDef="name">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>Patient Name</th>
          <td mat-cell *matCellDef="let row">{{ row.name }}</td>
        </ng-container>

        <ng-container matColumnDef="phone">
          <th mat-header-cell *matHeaderCellDef>Phone</th>
          <td mat-cell *matCellDef="let row">{{ row.phone }}</td>
        </ng-container>

        <ng-container matColumnDef="email">
          <th mat-header-cell *matHeaderCellDef>Email</th>
          <td mat-cell *matCellDef="let row">{{ row.email }}</td>
        </ng-container>

        <ng-container matColumnDef="doctor">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>Assigned Doctor</th>
          <td mat-cell *matCellDef="let row">{{ row.doctor }}</td>
        </ng-container>

        <ng-container matColumnDef="lastVisit">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>Last Visit</th>
          <td mat-cell *matCellDef="let row">{{ row.lastVisit }}</td>
        </ng-container>

        <ng-container matColumnDef="status">
          <th mat-header-cell *matHeaderCellDef mat-sort-header>Status</th>
          <td mat-cell *matCellDef="let row">
            <mat-chip-set>
              <mat-chip [class.active]="row.status === 'Active'" [class.pending]="row.status === 'Pending'" [class.inactive]="row.status === 'Inactive'">
                {{ row.status }}
              </mat-chip>
            </mat-chip-set>
          </td>
        </ng-container>

        <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef>Actions</th>
          <td mat-cell *matCellDef="let row">
            <div class="actions">
              <button mat-icon-button aria-label="View" class="action-btn">
                <mat-icon>visibility</mat-icon>
              </button>
              <button mat-icon-button aria-label="Edit" class="action-btn">
                <mat-icon>edit</mat-icon>
              </button>
              <button mat-icon-button aria-label="Delete" class="action-btn">
                <mat-icon>delete</mat-icon>
              </button>
            </div>
          </td>
        </ng-container>

        <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
        <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
      </table>

      <ng-template #emptyState>
        <div class="empty-state">
          <div class="empty-illustration">
            <svg width="220" height="140" viewBox="0 0 220 140" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="48" y="32" width="124" height="76" rx="18" fill="#EEF2FF" />
              <rect x="66" y="48" width="60" height="10" rx="5" fill="#2563EB" fill-opacity="0.18" />
              <rect x="66" y="66" width="84" height="8" rx="4" fill="#DBEAFE" />
              <circle cx="154" cy="86" r="24" fill="#FFFFFF" />
              <path d="M154 70C160.6 70 166 75.4 166 82V88H142V82C142 75.4 147.4 70 154 70Z" fill="#2563EB" />
              <path d="M148 94H160V100H148V94Z" fill="#22C55E" />
            </svg>
          </div>
          <h3>No patients yet</h3>
          <p>Add your first patient to begin organizing care journeys.</p>
        </div>
      </ng-template>
    </div>
  `,
  styleUrls: ['./patient-table.component.scss']
})
export class PatientTableComponent {
  @Input() set dataSource(value: MatTableDataSource<PatientRow>) {
    this._dataSource = value;
  }
  get dataSource(): MatTableDataSource<PatientRow> {
    return this._dataSource;
  }
  private _dataSource = new MatTableDataSource<PatientRow>([]);

  @Input() paginator!: MatPaginator;
  @Output() sortChange = new EventEmitter<Sort>();

  @ViewChild(MatSort) sort!: MatSort;

  displayedColumns = ['avatar', 'name', 'phone', 'email', 'doctor', 'lastVisit', 'status', 'actions'];

  ngAfterViewInit(): void {
    if (this.sort) {
      this.dataSource.sort = this.sort;
    }
    if (this.paginator) {
      this.dataSource.paginator = this.paginator;
    }
  }

  handleSort(sort: Sort): void {
    this.sortChange.emit(sort);
  }
}
