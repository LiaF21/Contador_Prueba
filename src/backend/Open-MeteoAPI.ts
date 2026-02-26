export interface WeatherRequest {
  latitude: number
  longitude: number
}

export interface CurrentWeather {
  temperature: number
  windspeed: number
  winddirection: number
  weathercode: number
  is_day: number
  time: string
}

export interface WeatherResponse {
  latitude: number
  longitude: number
  generationtime_ms: number
  utc_offset_seconds: number
  timezone: string
  timezone_abbreviation: string
  elevation: number
  current_weather: CurrentWeather
}

const BASE_URL = 'https://api.open-meteo.com/v1/forecast'

export async function fetchWeather(
  params: WeatherRequest,
): Promise<WeatherResponse> {
  const url = new URL(BASE_URL)
  url.searchParams.set('latitude', params.latitude.toString())
  url.searchParams.set('longitude', params.longitude.toString())
  url.searchParams.set('current_weather', 'true')

  const res = await fetch(url.toString())
  if (!res.ok) {
    throw new Error(`API responded with status ${res.status}`)
  }

  const json = (await res.json()) as WeatherResponse
  return json
}
