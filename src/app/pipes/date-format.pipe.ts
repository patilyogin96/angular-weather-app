import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'dateFormat',
  standalone: true
})
export class DateFormatPipe implements PipeTransform {

  /**
   * Formats Unix timestamps or Date objects to readable date strings
   * @param value - Unix timestamp (seconds) or Date object
   * @param format - Format type: 'full' | 'short' | 'time' | 'date' | 'datetime' | 'relative'
   * @returns Formatted date string
   * 
   * Usage examples:
   * {{ 1704067200 | dateFormat }}              // "Monday, January 1, 2024"
   * {{ 1704067200 | dateFormat:'short' }}      // "Jan 1, 2024"
   * {{ 1704067200 | dateFormat:'time' }}       // "12:00 PM"
   * {{ 1704067200 | dateFormat:'datetime' }}   // "Jan 1, 2024 12:00 PM"
   * {{ 1704067200 | dateFormat:'relative' }}   // "2 hours ago"
   */
  transform(value: number | Date | null | undefined, format: 'full' | 'short' | 'time' | 'date' | 'datetime' | 'relative' = 'full'): string {
    if (!value) {
      return '--';
    }

    let date: Date;

    // Convert Unix timestamp to Date if needed
    if (typeof value === 'number') {
      // Check if timestamp is in seconds (Unix) or milliseconds
      // Unix timestamps are typically 10 digits, milliseconds are 13
      date = value < 10000000000 ? new Date(value * 1000) : new Date(value);
    } else {
      date = value;
    }

    // Validate date
    if (isNaN(date.getTime())) {
      return '--';
    }

    switch (format) {
      case 'full':
        return this.formatFull(date);
      case 'short':
        return this.formatShort(date);
      case 'time':
        return this.formatTime(date);
      case 'date':
        return this.formatDate(date);
      case 'datetime':
        return this.formatDateTime(date);
      case 'relative':
        return this.formatRelative(date);
      default:
        return this.formatFull(date);
    }
  }

  private formatFull(date: Date): string {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    return date.toLocaleDateString('en-US', options);
  }

  private formatShort(date: Date): string {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    };
    return date.toLocaleDateString('en-US', options);
  }

  private formatTime(date: Date): string {
    const options: Intl.DateTimeFormatOptions = {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    };
    return date.toLocaleTimeString('en-US', options);
  }

  private formatDate(date: Date): string {
    const options: Intl.DateTimeFormatOptions = {
      month: 'short',
      day: 'numeric'
    };
    return date.toLocaleDateString('en-US', options);
  }

  private formatDateTime(date: Date): string {
    return `${this.formatShort(date)} ${this.formatTime(date)}`;
  }

  private formatRelative(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffSecs < 60) {
      return 'just now';
    } else if (diffMins < 60) {
      return `${diffMins} ${diffMins === 1 ? 'minute' : 'minutes'} ago`;
    } else if (diffHours < 24) {
      return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`;
    } else if (diffDays < 7) {
      return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`;
    } else {
      return this.formatShort(date);
    }
  }

  /**
   * Get day of week name
   */
  getDayName(date: Date, format: 'long' | 'short' = 'long'): string {
    const options: Intl.DateTimeFormatOptions = {
      weekday: format
    };
    return date.toLocaleDateString('en-US', options);
  }

  /**
   * Check if date is today
   */
  isToday(date: Date): boolean {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  }
}