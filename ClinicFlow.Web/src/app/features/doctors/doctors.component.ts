import { Component } from '@angular/core';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [PageHeaderComponent],
  template: `
    <app-page-header title="Doctors" subtitle="Professional scheduling and team management"></app-page-header>
  `
})
export class DoctorsComponent {}
