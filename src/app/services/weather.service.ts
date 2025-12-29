import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { environment } from '../../environment/environment';
import { Forecast, ForecastItem, OpenWeatherMapForecastResponse, OpenWeatherMapResponse, Weather } from '../models/weather.model';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  constructor(private http: HttpClient) { }

  private apiKey = environment.openWeatherMap.apiKey;
  private baseUrl = environment.openWeatherMap.baseUrl;


   /**
   * Get current weather for a city
   * @param city - City name (e.g., "London", "New York")
   * @returns Observable of Weather data
   */
  getCurrentWeather(city: string): Observable<Weather> {
    const params = new HttpParams()
      .set('q', city)
      .set('appid', this.apiKey)
      .set('units', 'imperial'); // Use 'metric' for Celsius

    const url = `${this.baseUrl}/weather`;

    console.log(`🌤️ Fetching current weather for: ${city}`);

    return this.http.get<OpenWeatherMapResponse>(url, { params }).pipe(
      tap(response => {
        console.log('✅ Current Weather API Response:', response);
      }),
      map(response => this.mapToWeather(response)),
      tap(weather => {
        console.log('🎯 Mapped Weather Data:', weather);
      }),
      catchError(this.handleError)
    );
  }


    /**
   * Get 5-day weather forecast for a city
   * @param city - City name (e.g., "London", "New York")
   * @returns Observable of Forecast data
   */
  getForecast(city: string): Observable<Forecast> {
    const params = new HttpParams()
      .set('q', city)
      .set('appid', this.apiKey)
      .set('units', 'imperial') // Use 'metric' for Celsius
      .set('cnt', '40'); // 40 items = 5 days (3-hour intervals)

    const url = `${this.baseUrl}/forecast`;

    console.log(`📅 Fetching 5-day forecast for: ${city}`);

    return this.http.get<OpenWeatherMapForecastResponse>(url, { params }).pipe(
      tap(response => {
        console.log('✅ Forecast API Response:', response);
        console.log(`📊 Forecast contains ${response.list.length} data points`);
      }),
      map(response => this.mapToForecast(response)),
      tap(forecast => {
        console.log('🎯 Mapped Forecast Data:', forecast);
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Get weather icon URL from OpenWeatherMap
   * @param iconCode - Icon code from API (e.g., "01d")
   * @returns Full URL to weather icon
   */
  getWeatherIconUrl(iconCode: string): string {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  }

  /**
   * Map OpenWeatherMap API response to our Weather interface
   */
  private mapToWeather(response: OpenWeatherMapResponse): Weather {
    return {
      city: response.name,
      temperature: Math.round(response.main.temp),
      description: response.weather[0].description,
      icon: response.weather[0].icon,
      humidity: response.main.humidity,
      windSpeed: Math.round(response.wind.speed),
      feelsLike: Math.round(response.main.feels_like),
      tempMin: Math.round(response.main.temp_min),
      tempMax: Math.round(response.main.temp_max),
      pressure: response.main.pressure
    };
  }

  /**
   * Map OpenWeatherMap Forecast API response to our Forecast interface
   */
  private mapToForecast(response: OpenWeatherMapForecastResponse): Forecast {
    const forecastItems: ForecastItem[] = response.list.map(item => ({
      dt: item.dt,
      date: new Date(item.dt * 1000),
      temperature: Math.round(item.main.temp),
      tempMin: Math.round(item.main.temp_min),
      tempMax: Math.round(item.main.temp_max),
      description: item.weather[0].description,
      icon: item.weather[0].icon,
      humidity: item.main.humidity,
      windSpeed: Math.round(item.wind.speed)
    }));

    return {
      city: response.city.name,
      items: forecastItems
    };
  }

  /**
   * Handle HTTP errors
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred while fetching weather data.';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Client Error: ${error.error.message}`;
      console.error('❌ Client-side error:', error.error.message);
    } else {
      // Server-side error
      console.error('❌ Server-side error:', {
        status: error.status,
        message: error.message,
        body: error.error
      });

      switch (error.status) {
        case 404:
          errorMessage = 'City not found. Please check the city name and try again.';
          break;
        case 401:
          errorMessage = 'Invalid API key. Please check your OpenWeatherMap API key.';
          break;
        case 429:
          errorMessage = 'Too many requests. Please try again later.';
          break;
        case 500:
        case 502:
        case 503:
          errorMessage = 'Weather service is temporarily unavailable. Please try again later.';
          break;
        default:
          errorMessage = `Error ${error.status}: ${error.message}`;
      }
    }

    return throwError(() => new Error(errorMessage));
  }
}