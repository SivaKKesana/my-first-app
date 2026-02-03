// src/app/app.component.ts
import { Component, OnInit } from '@angular/core';
import { DataService, Forecast } from './data.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>API Call Example</h1>
    <div *ngIf="forecasts.length; else noData">
      <div *ngFor="let f of forecasts">
        <h2>{{ f.date }}</h2>
        <p>{{ f.temperatureC }}°C ({{ f.temperatureF }}°F)</p>
        <p>{{ f.summary }}</p>
      </div>
    </div>
    <ng-template #noData>
      <p *ngIf="error">{{ error }}</p>
      <p *ngIf="!error">No forecast available.</p>
    </ng-template>
  `,
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  forecast: Forecast | null = null;
  error: string | null = null;

  constructor(private dataService: DataService) {}

  forecasts: Forecast[] = [];

  ngOnInit(): void {
  this.dataService.getForecast().subscribe({
      next: (data) => this.forecasts = data || [],
      error: (err) => {
        console.error('Error fetching forecast:', err);
        this.error = 'Failed to load data.';
      }
    });
  }
}
