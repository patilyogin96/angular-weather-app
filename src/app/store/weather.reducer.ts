import { createReducer, on } from '@ngrx/store';
import { WeatherState, initialWeatherState } from './weather.state';
import * as WeatherActions from './weather.actions';

export const weatherReducer = createReducer(
  initialWeatherState,
  on(WeatherActions.loadWeather, (state) => ({
    ...state,
    loading: true,
    error: null
  })),
  on(WeatherActions.loadWeatherSuccess, (state, { weather }) => ({
    ...state,
    loading: false,
    currentWeather: weather
  })),
  on(WeatherActions.loadWeatherFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error
  }))
);