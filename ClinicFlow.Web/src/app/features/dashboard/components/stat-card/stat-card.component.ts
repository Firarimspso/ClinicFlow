import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [MatCardModule, MatIconModule],
  template: `
    <mat-card class="stat-card" appearance="outlined">
      <div class="stat-card__icon" [style.background]="accent">
        <mat-icon>{{ icon }}</mat-icon>
      </div>
      <div class="stat-card__content">
        <p class="stat-card__title">{{ title }}</p>
        <h3 class="stat-card__value">{{ value }}</h3>
        <span class="stat-card__detail">{{ detail }}</span>
      </div>
    </mat-card>
  `,
  styleUrls: ['./stat-card.component.scss']
})
export class StatCardComponent {
  @Input() title = 'Metric';
  @Input() value = '—';
  @Input() detail = 'Placeholder';
  @Input() icon = 'insights';
  @Input() accent = 'linear-gradient(135deg, #dbeafe 0%, #eff6ff 100%)';
}
