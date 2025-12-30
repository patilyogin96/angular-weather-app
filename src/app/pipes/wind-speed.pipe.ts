import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'windSpeed',
  standalone: true
})
export class WindSpeedPipe implements PipeTransform {

  /**
   * Converts wind speed between different units
   * @param value - Wind speed value
   * @param targetUnit - Target unit: 'ms' | 'kmh' | 'mph' (default: 'mph')
   * @param sourceUnit - Source unit: 'ms' | 'kmh' | 'mph' (default: 'ms' - meters per second from API)
   * @param showUnit - Whether to show the unit label (default: true)
   * @returns Formatted wind speed string
   * 
   * Conversion factors:
   * 1 m/s = 3.6 km/h
   * 1 m/s = 2.237 mph
   * 1 km/h = 0.621 mph
   * 
   * Usage examples:
   * {{ 5 | windSpeed }}                    // "11 mph" (m/s to mph)
   * {{ 5 | windSpeed:'kmh' }}               // "18 km/h" (m/s to km/h)
   * {{ 10 | windSpeed:'mph':'kmh' }}        // "6 mph" (km/h to mph)
   * {{ 5 | windSpeed:'kmh':'ms':false }}    // "18" (no unit label)
   */
  transform(
    value: number | null | undefined, 
    targetUnit: 'ms' | 'kmh' | 'mph' = 'mph',
    sourceUnit: 'ms' | 'kmh' | 'mph' = 'ms',
    showUnit: boolean = true
  ): string {
    if (value === null || value === undefined || isNaN(value)) {
      return showUnit ? '-- mph' : '--';
    }

    // First convert source to m/s (meters per second) as base unit
    let ms: number;
    
    switch (sourceUnit) {
      case 'ms':
        ms = value;
        break;
      case 'kmh':
        ms = value / 3.6;
        break;
      case 'mph':
        ms = value / 2.237;
        break;
      default:
        ms = value;
    }

    // Then convert from m/s to target unit
    let result: number;
    let unit: string;

    switch (targetUnit) {
      case 'ms':
        result = ms;
        unit = 'm/s';
        break;
      case 'kmh':
        result = ms * 3.6;
        unit = 'km/h';
        break;
      case 'mph':
        result = ms * 2.237;
        unit = 'mph';
        break;
      default:
        result = ms;
        unit = 'm/s';
    }

    const roundedValue = Math.round(result);
    return showUnit ? `${roundedValue} ${unit}` : `${roundedValue}`;
  }

  /**
   * Get wind description based on Beaufort scale
   */
  getWindDescription(speedMs: number): string {
    if (speedMs < 0.5) return 'Calm';
    if (speedMs < 1.6) return 'Light air';
    if (speedMs < 3.4) return 'Light breeze';
    if (speedMs < 5.5) return 'Gentle breeze';
    if (speedMs < 8.0) return 'Moderate breeze';
    if (speedMs < 10.8) return 'Fresh breeze';
    if (speedMs < 13.9) return 'Strong breeze';
    if (speedMs < 17.2) return 'Near gale';
    if (speedMs < 20.8) return 'Gale';
    if (speedMs < 24.5) return 'Strong gale';
    if (speedMs < 28.5) return 'Storm';
    if (speedMs < 32.7) return 'Violent storm';
    return 'Hurricane';
  }
}