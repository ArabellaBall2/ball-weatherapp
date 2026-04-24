const API_KEY = '25362ffe51cb410b92524859262104'
const BASE_URL = 'https://api.weatherapi.com/v1'

export async function searchLocations(query) {
  if (!query) return []

  try {
    const res = await fetch(`${BASE_URL}/search.json?key=${API_KEY}&q=${query}`)

    if (!res.ok) throw new Error('Failed to fetch locations')

    return await res.json()
  } catch (error) {
    console.error('searchLocations error:', error)
    return []
  }
}

export async function getWeatherByLocation(location) {
  if (!location) return null

  try {
    const res = await fetch(
      `${BASE_URL}/forecast.json?key=${API_KEY}&q=${location}&days=3&aqi=no&alerts=no`,
    )

    if (!res.ok) throw new Error('Failed to fetch weather data')

    return await res.json()
  } catch (error) {
    console.error('getWeatherByLocation error:', error)
    return null
  }
}

export function formatHourlyData(forecastDay) {
  if (!forecastDay?.hour) return { labels: [], temps: [], rain: [] }

  return {
    labels: forecastDay.hour.map((h) => h.time.split(' ')[1]),
    temps: forecastDay.hour.map((h) => h.temp_f),
    rain: forecastDay.hour.map((h) => h.precip_in),
  }
}
