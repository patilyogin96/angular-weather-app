import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'weatherIcon',
  standalone: true
})
export class WeatherIconPipe implements PipeTransform {

  /**
   * Maps OpenWeatherMap icon codes to display URLs
   * @param iconCode - OpenWeatherMap icon code (e.g., '01d', '10n')
   * @param size - Icon size: 'small' (50x50), 'medium' (100x100), 'large' (200x200)
   * @returns Full URL to the weather icon
   * 
   * Icon codes reference:
   * 01d/01n - clear sky
   * 02d/02n - few clouds
   * 03d/03n - scattered clouds
   * 04d/04n - broken clouds
   * 09d/09n - shower rain
   * 10d/10n - rain
   * 11d/11n - thunderstorm
   * 13d/13n - snow
   * 50d/50n - mist
   * 
   * Usage:
   * <img [src]="weather.icon | weatherIcon" />
   * <img [src]="weather.icon | weatherIcon:'large'" />
   */
  transform(iconCode: string | null | undefined, size: 'small' | 'medium' | 'large' = 'medium'): string {
    if (!iconCode) {
      // Return default icon if no code provided
      return 'https://openweathermap.org/img/wn/01d@2x.png';
    }

    // Map size to OpenWeatherMap size parameters
    let sizeParam: string;
    switch (size) {
      case 'small':
        sizeParam = ''; // 50x50 (no suffix)
        break;
      case 'large':
        sizeParam = '@4x'; // 200x200
        break;
      case 'medium':
      default:
        sizeParam = '@2x'; // 100x100
        break;
    }

    return `https://openweathermap.org/img/wn/${iconCode}${sizeParam}.png`;
  }

  /**
   * Get Font Awesome icon class based on weather icon code
   * Useful as a fallback or alternative display
   */
  getFontAwesomeIcon(iconCode: string): string {
    const iconMap: { [key: string]: string } = {
      '01d': 'fa-sun',
      '01n': 'fa-moon',
      '02d': 'fa-cloud-sun',
      '02n': 'fa-cloud-moon',
      '03d': 'fa-cloud',
      '03n': 'fa-cloud',
      '04d': 'fa-cloud',
      '04n': 'fa-cloud',
      '09d': 'fa-cloud-showers-heavy',
      '09n': 'fa-cloud-showers-heavy',
      '10d': 'fa-cloud-rain',
      '10n': 'fa-cloud-rain',
      '11d': 'fa-bolt',
      '11n': 'fa-bolt',
      '13d': 'fa-snowflake',
      '13n': 'fa-snowflake',
      '50d': 'fa-smog',
      '50n': 'fa-smog'
    };

    return iconMap[iconCode] || 'fa-cloud';
  }
}