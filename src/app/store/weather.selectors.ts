import { createFeatureSelector, createSelector } from '@ngrx/store';
import { WeatherState } from './weather.state';

export const selectWeatherState = createFeatureSelector<WeatherState>('weather');

export const selectCurrentWeather = createSelector(
  selectWeatherState,
  (state: WeatherState) => state.currentWeather
);

export const selectWeatherLoading = createSelector(
  selectWeatherState,
  (state: WeatherState) => state.loading
);

export const selectWeatherError = createSelector(
  selectWeatherState,
  (state: WeatherState) => state.error
);