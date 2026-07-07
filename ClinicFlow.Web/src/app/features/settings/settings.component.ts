import { Component } from '@angular/core';
import { PageHeaderComponent } from '../../shared/components/page-header/page-header.component';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [PageHeaderComponent],
  template: `
    <app-page-header title="Settings" subtitle="Configuration and system preferences"></app-page-header>
  `
})
export class SettingsComponent {}
