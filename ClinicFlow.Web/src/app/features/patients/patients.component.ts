import { Component, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { MatSortModule, Sort } from '@angular/material/sort';
import { PatientTableComponent, PatientRow } from './components/patient-table/patient-table.component';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [MatButtonModule, MatFormFieldModule, MatIconModule, MatInputModule, MatSelectModule, MatPaginatorModule, MatSortModule, PatientTableComponent],
  template: `
    <section class="patients-page">
      <header class="page-header">
        <div>
          <p class="eyebrow">Patient records</p>
          <h1>Patients</h1>
          <p class="subtitle">Manage patient records</p>
        </div>
        <button mat-flat-button color="primary" class="add-button">
          <mat-icon>person_add</mat-icon>
          Add Patient
        </button>
      </header>

      <div class="toolbar">
        <mat-form-field appearance="outline" class="search-field">
          <mat-icon matPrefix>search</mat-icon>
          <input matInput placeholder="Search patients" (keyup)="applyFilter($event)" />
        </mat-form-field>

        <div class="filters">
          <mat-form-field appearance="outline">
            <mat-label>Status</mat-label>
            <mat-select>
              <mat-option value="all">All</mat-option>
              <mat-option value="active">Active</mat-option>
              <mat-option value="inactive">Inactive</mat-option>
              <mat-option value="pending">Pending</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Assigned Doctor</mat-label>
            <mat-select>
              <mat-option value="all">All</mat-option>
              <mat-option value="dr-rivera">Dr. Rivera</mat-option>
              <mat-option value="dr-patel">Dr. Patel</mat-option>
              <mat-option value="dr-kim">Dr. Kim</mat-option>
              <mat-option value="dr-johnson">Dr. Johnson</mat-option>
            </mat-select>
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Last Visit</mat-label>
            <input matInput type="date" />
          </mat-form-field>
        </div>
      </div>

      <app-patient-table [dataSource]="dataSource" [paginator]="paginator" (sortChange)="onSortChange($event)"></app-patient-table>

      <mat-paginator
        #paginator
        [length]="allPatients.length"
        [pageSize]="10"
        [pageSizeOptions]="[5, 10, 20, 50]"
        showFirstLastButtons
      ></mat-paginator>
    </section>
  `,
  styleUrls: ['./patients.component.scss']
})
export class PatientsComponent {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  allPatients: PatientRow[] = [
    { id: 1, name: 'Alicia Chen', phone: '(555) 014-1024', email: 'alicia.chen@email.com', doctor: 'Dr. Rivera', lastVisit: 'Jul 03, 2026', status: 'Active' },
    { id: 2, name: 'Marcus Lee', phone: '(555) 014-1178', email: 'marcus.lee@email.com', doctor: 'Dr. Patel', lastVisit: 'Jun 27, 2026', status: 'Pending' },
    { id: 3, name: 'Sophia Nguyen', phone: '(555) 014-2201', email: 'sophia.nguyen@email.com', doctor: 'Dr. Kim', lastVisit: 'Jun 18, 2026', status: 'Inactive' },
    { id: 4, name: 'James Mitchell', phone: '(555) 014-3342', email: 'james.mitchell@email.com', doctor: 'Dr. Rivera', lastVisit: 'Jul 02, 2026', status: 'Active' },
    { id: 5, name: 'Elena Rodriguez', phone: '(555) 014-4567', email: 'elena.rodriguez@email.com', doctor: 'Dr. Johnson', lastVisit: 'Jun 30, 2026', status: 'Active' },
    { id: 6, name: 'David Park', phone: '(555) 014-5678', email: 'david.park@email.com', doctor: 'Dr. Patel', lastVisit: 'Jun 28, 2026', status: 'Active' },
    { id: 7, name: 'Isabella Thompson', phone: '(555) 014-6789', email: 'isabella.thompson@email.com', doctor: 'Dr. Kim', lastVisit: 'Jun 15, 2026', status: 'Pending' },
    { id: 8, name: 'Christopher Davis', phone: '(555) 014-7890', email: 'chris.davis@email.com', doctor: 'Dr. Rivera', lastVisit: 'Jul 01, 2026', status: 'Active' },
    { id: 9, name: 'Olivia Martinez', phone: '(555) 014-8901', email: 'olivia.martinez@email.com', doctor: 'Dr. Johnson', lastVisit: 'Jun 20, 2026', status: 'Inactive' },
    { id: 10, name: 'Ryan Williams', phone: '(555) 014-9012', email: 'ryan.williams@email.com', doctor: 'Dr. Kim', lastVisit: 'Jul 04, 2026', status: 'Active' },
    { id: 11, name: 'Amelia Garcia', phone: '(555) 014-0123', email: 'amelia.garcia@email.com', doctor: 'Dr. Patel', lastVisit: 'Jun 25, 2026', status: 'Active' },
    { id: 12, name: 'Benjamin Anderson', phone: '(555) 014-1234', email: 'ben.anderson@email.com', doctor: 'Dr. Rivera', lastVisit: 'Jun 19, 2026', status: 'Pending' }
  ];

  dataSource: MatTableDataSource<PatientRow>;

  constructor() {
    this.dataSource = new MatTableDataSource(this.allPatients);
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  onSortChange(sort: Sort): void {
    const data = this.allPatients.slice();
    if (!sort.active || sort.direction === '') {
      this.dataSource.data = data;
      return;
    }

    this.dataSource.data = data.sort((a, b) => {
      const isAsc = sort.direction === 'asc';
      const aValue = (a as any)[sort.active];
      const bValue = (b as any)[sort.active];

      if (typeof aValue === 'string') {
        return isAsc ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
      }
      return isAsc ? aValue - bValue : bValue - aValue;
    });
  }
}
