// src/app/data.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Define an interface for the expected data structure (best practice)
export interface Forecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private apiUrl = 'http://localhost:5059/api/WeatherForecast';

  constructor(private http: HttpClient) { }

  getForecast(): Observable<Forecast[]> {
    // Use the get method with a generic type for a typed response
    return this.http.get<Forecast[]>(this.apiUrl);
  }
}
