import { Component } from '@angular/core';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [PageHeaderComponent],
  template: `
    <app-page-header title="Appointments" subtitle="Book and track clinical visits"></app-page-header>
  `
})
export class AppointmentsComponent {}
