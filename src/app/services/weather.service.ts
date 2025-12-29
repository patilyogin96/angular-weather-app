import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  constructor() { }

  getWeather(city: string): Observable<any> {
    // Placeholder - will be implemented later with actual API
    return of({
      city,
      temperature: 72,
      condition: 'Sunny',
      humidity: 65,
      windSpeed: 10
    });
  }
}