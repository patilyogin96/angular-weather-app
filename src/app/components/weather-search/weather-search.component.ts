import { ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Weather } from '../../models/weather.model';
import { catchError, debounceTime, distinctUntilChanged, of, Subject, takeUntil } from 'rxjs';
import { WeatherService } from '../../services/weather.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-weather-search',
  imports: [CommonModule,ReactiveFormsModule],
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

  private destroy$ = new Subject<void>();

  constructor(
    private weatherService: WeatherService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    debugger
    this.setupSearch();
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



}
