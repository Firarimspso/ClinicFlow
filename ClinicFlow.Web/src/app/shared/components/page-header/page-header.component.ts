import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [MatCardModule],
  template: `
    <mat-card appearance="outlined">
      <mat-card-content>
        <h2>{{ title }}</h2>
        <p>{{ subtitle }}</p>
      </mat-card-content>
    </mat-card>
  `
})
export class PageHeaderComponent {
  @Input() title = 'Page';
  @Input() subtitle = 'Enterprise placeholder page';
}
