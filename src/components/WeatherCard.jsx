import { getWeatherIcon } from '../utils/weatherIcon'
import { useFavorites } from '../store/favoritesStore'

function WeatherCard({ weather }) {
  const favorites = useFavorites((state) => state.favorites)
  const addFavorite = useFavorites((state) => state.addFavorite)

  const icon = getWeatherIcon(weather.code)

  const isFavorite = favorites.some(
    (item) => item.name === weather.name && item.country === weather.country
  )

  const handleAdd = () => {
    addFavorite({ name: weather.name, country: weather.country })
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6 text-center">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        {weather.name}، {weather.country}
      </h2>

      <div className="text-7xl my-4">{icon.emoji}</div>
      <p className="text-gray-600 dark:text-gray-300 mb-2">{icon.text}</p>

      <p className="text-5xl font-bold text-gray-900 dark:text-white mb-6">
        {weather.temp}°C
      </p>

      <div className="flex justify-around mb-6 text-gray-700 dark:text-gray-200">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">الرطوبة</p>
          <p className="font-semibold">{weather.humidity}%</p>
        </div>
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">سرعة الرياح</p>
          <p className="font-semibold">{weather.wind} km/h</p>
        </div>
      </div>

      <button
        onClick={handleAdd}
        disabled={isFavorite}
        className="px-4 py-2 rounded-lg bg-yellow-400 text-gray-900 hover:bg-yellow-500 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isFavorite ? '⭐ في المفضلة' : '⭐ أضف للمفضلة'}
      </button>
    </div>
  )
}

export default WeatherCard
