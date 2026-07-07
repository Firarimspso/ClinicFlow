import { Component } from '@angular/core';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [PageHeaderComponent],
  template: `
    <app-page-header title="Patients" subtitle="Patient records and care coordination"></app-page-header>
  `
})
export class PatientsComponent {}
