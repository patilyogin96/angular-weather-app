import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Weather } from '../../models/weather.model';
import { catchError, debounceTime, distinctUntilChanged, of, Subject, takeUntil } from 'rxjs';
import { WeatherService } from '../../services/weather.service';
import { CommonModule } from '@angular/common';
import { WeatherIconPipe } from '../../pipes/weather-icon.pipe';
import { DateFormatPipe } from '../../pipes/date-format.pipe';
import { TemperaturePipe } from '../../pipes/temperature.pipe';
import { WindSpeedPipe } from '../../pipes/wind-speed.pipe';

@Component({
  selector: 'app-weather-search',
  imports: [CommonModule, ReactiveFormsModule, WeatherIconPipe, DateFormatPipe, TemperaturePipe, WindSpeedPipe],
  templateUrl: './weather-search.component.html',
  styleUrl: './weather-search.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class WeatherSearchComponent implements OnInit {
  searchControl = new FormControl('');
  weather: Weather | null = null;
  loading = false;
  error: string | null = null;
  hasSearched = false;
  temperatureUnit: 'C' | 'F' = 'F'; // Temperature unit toggle
  windSpeedUnit: 'ms' | 'kmh' | 'mph' = 'mph'; // Wind speed unit
  currentTime = new Date(); // For displaying current time

  private destroy$ = new Subject<void>();

  constructor(
    private weatherService: WeatherService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    debugger
    this.setupSearch();
    setInterval(() => {
      this.currentTime = new Date();
      this.cdr.markForCheck();
    }, 60000);
  }

  ngOnDestroy(): void {
    debugger
    this.destroy$.next();
    this.destroy$.complete();
  }

  private setupSearch(): void {
    debugger
    this.searchControl.valueChanges
      .pipe(
        debounceTime(1000), // Wait 1000ms after user stops typing
        distinctUntilChanged(), // Only emit if value has changed
        takeUntil(this.destroy$)
      )
      .subscribe(city => {
        debugger
        if (city && city.trim().length > 0) {
          this.searchWeather(city.trim());
        } else {
          this.resetSearch();
        }
      });
  }

  private searchWeather(city: string): void {
    this.loading = true;
    this.error = null;
    this.hasSearched = true;
    this.cdr.markForCheck();
    debugger

    console.log(`🔍 Searching weather for: ${city}`);

    this.weatherService.getCurrentWeather(city)
      .pipe(
        takeUntil(this.destroy$),
        catchError(error => {
          console.error('❌ Weather search error:', error);
          this.error = error.message || 'Failed to fetch weather data';
          this.weather = null;
          this.loading = false;
          this.cdr.markForCheck();
          return of(null);
        })
      )
      .subscribe(weather => {
        if (weather) {
          this.weather = weather;
          this.error = null;
          console.log('✅ Weather data received:', weather);
        }
        this.loading = false;
        this.cdr.markForCheck();
      });
  }


  private resetSearch(): void {
    this.weather = null;
    this.error = null;
    this.loading = false;
    this.hasSearched = false;
    this.cdr.markForCheck();
  }

  getWeatherIconUrl(icon: string): string {
    return this.weatherService.getWeatherIconUrl(icon);
  }

  clearSearch(): void {
    this.searchControl.setValue('');
    this.resetSearch();
  }

  toggleTemperatureUnit(): void {
    this.temperatureUnit = this.temperatureUnit === 'F' ? 'C' : 'F';
    this.cdr.markForCheck();
  }

  toggleWindSpeedUnit(): void {
    const units: ('ms' | 'kmh' | 'mph')[] = ['mph', 'kmh', 'ms'];
    const currentIndex = units.indexOf(this.windSpeedUnit);
    this.windSpeedUnit = units[(currentIndex + 1) % units.length];
    this.cdr.markForCheck();
  }




}
