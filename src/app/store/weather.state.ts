export interface WeatherState {
  loading: boolean;
  error: string | null;
  currentWeather: any | null;
}

export const initialWeatherState: WeatherState = {
  loading: false,
  error: null,
  currentWeather: null
};