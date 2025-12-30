import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'temperature',
  standalone: true
})
export class TemperaturePipe implements PipeTransform {

  /**
   * Converts temperature values between different units
   * @param value - Temperature value (can be in Kelvin, Celsius, or Fahrenheit)
   * @param args - [targetUnit, sourceUnit?]
   *   targetUnit: 'C' | 'F' | 'K' (default: 'F')
   *   sourceUnit: 'C' | 'F' | 'K' (default: 'K' - Kelvin from API)
   * @returns Formatted temperature string with unit symbol
   * 
   * Usage examples:
   * {{ 293.15 | temperature }}           // "68°F" (Kelvin to Fahrenheit)
   * {{ 293.15 | temperature:'C' }}       // "20°C" (Kelvin to Celsius)
   * {{ 20 | temperature:'F':'C' }}       // "68°F" (Celsius to Fahrenheit)
   * {{ 68 | temperature:'C':'F' }}       // "20°C" (Fahrenheit to Celsius)
   */
  transform(value: number | null | undefined, targetUnit: 'C' | 'F' | 'K' = 'F', sourceUnit: 'C' | 'F' | 'K' = 'K'): string {
    if (value === null || value === undefined || isNaN(value)) {
      return '--°';
    }

    // First convert source to Kelvin (if not already)
    let kelvin: number;
    
    switch (sourceUnit) {
      case 'K':
        kelvin = value;
        break;
      case 'C':
        kelvin = value + 273.15;
        break;
      case 'F':
        kelvin = (value - 32) * (5/9) + 273.15;
        break;
      default:
        kelvin = value;
    }

    // Then convert from Kelvin to target unit
    let result: number;
    let unit: string;

    switch (targetUnit) {
      case 'K':
        result = kelvin;
        unit = 'K';
        break;
      case 'C':
        result = kelvin - 273.15;
        unit = '°C';
        break;
      case 'F':
        result = (kelvin - 273.15) * (9/5) + 32;
        unit = '°F';
        break;
      default:
        result = kelvin;
        unit = 'K';
    }

    return `${Math.round(result)}${unit}`;
  }

}