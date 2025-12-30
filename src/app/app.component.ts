import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WeatherCardComponent } from './components/weather-card/weather-card.component';
import { HeaderComponent } from './components/header/header.component';
import { WeatherService } from './services/weather.service';
import { WeatherSearchComponent } from "./components/weather-search/weather-search.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, WeatherCardComponent, HeaderComponent, WeatherSearchComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'weather-dashboard';

    constructor(private weatherService: WeatherService) {}
    ngOnInit(): void {
          this.testWeatherService();

    }

    private testWeatherService(): void {
    console.log('🚀 Starting Weather Service Tests...');
    console.log('================================================');

    // Test 1: Get current weather for London
    console.log('\n📍 Test 1: Current Weather for London');
    this.weatherService.getCurrentWeather('London').subscribe({
      next: (weather) => {
        console.log('✅ SUCCESS - Current Weather:', weather);
      },
      error: (error) => {
        console.error('❌ ERROR - Current Weather:', error.message);
      }
    });

    console.log('\n📍 Test 4: Error Handling (Invalid City)');
    this.weatherService.getCurrentWeather('InvalidCityXYZ123').subscribe({
      next: (weather) => {
        console.log('✅ SUCCESS - Current Weather:', weather);
      },
      error: (error) => {
        console.error('❌ EXPECTED ERROR - Invalid City:', error.message);
      }
    });

  }
}
