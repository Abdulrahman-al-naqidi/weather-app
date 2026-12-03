import { useEffect, useState } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import Favorites from './components/Favorites'
import ThemeButton from './components/ThemeButton'

const GEO_URL = import.meta.env.VITE_GEO_URL
const WEATHER_URL = import.meta.env.VITE_WEATHER_URL

function App() {
  const [city, setCity] = useState('Cairo')
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const getWeather = async (cityName) => {
    const name = cityName.trim()
    if (!name) return

    setLoading(true)
    setError('')

    try {
      const geoRes = await fetch(
        `${GEO_URL}/search?name=${encodeURIComponent(name)}&count=1`
      )
      const geoData = await geoRes.json()

      if (!geoData.results) {
        setWeather(null)
        setError('المدينة مش موجودة، جرب اسم تاني')
        return
      }

      const place = geoData.results[0]

      const weatherRes = await fetch(
        `${WEATHER_URL}/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`
      )
      const weatherData = await weatherRes.json()

      setWeather({
        name: place.name,
        country: place.country,
        temp: weatherData.current.temperature_2m,
        humidity: weatherData.current.relative_humidity_2m,
        wind: weatherData.current.wind_speed_10m,
        code: weatherData.current.weather_code,
      })
    } catch (err) {
      setWeather(null)
      setError('حصلت مشكلة في الاتصال، حاول تاني')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getWeather('Cairo')
  }, [])

  const handleSearch = () => {
    getWeather(city)
  }

  const handleSelectFavorite = (name) => {
    setCity(name)
    getWeather(name)
  }

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
      <div className="max-w-xl mx-auto p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            تطبيق الطقس
          </h1>
          <ThemeButton />
        </div>

        <SearchBar value={city} onChange={setCity} onSearch={handleSearch} />

        {loading && (
          <p className="text-center text-gray-600 dark:text-gray-300">
            Loading...
          </p>
        )}

        {error && (
          <p className="text-center p-3 rounded-lg bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200">
            {error}
          </p>
        )}

        {!loading && weather && <WeatherCard weather={weather} />}

        <Favorites onSelect={handleSelectFavorite} />
      </div>
    </div>
  )
}

export default App
