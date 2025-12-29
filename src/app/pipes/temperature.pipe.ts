import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'temperature',
  standalone: true
})
export class TemperaturePipe implements PipeTransform {

  transform(value: number, unit: 'C' | 'F' = 'F'): string {
    if (value === null || value === undefined) {
      return '';
    }
    
    return `${Math.round(value)}°${unit}`;
  }

}