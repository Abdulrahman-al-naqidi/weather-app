import { useFavorites } from '../store/favoritesStore'

function Favorites({ onSelect }) {
  const favorites = useFavorites((state) => state.favorites)
  const removeFavorite = useFavorites((state) => state.removeFavorite)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
      <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
        المدن المفضلة
      </h3>

      {favorites.length === 0 && (
        <p className="text-gray-500 dark:text-gray-400">
          لسه مضفتش مدن، دوس ⭐ على أي مدينة تحفظها هنا.
        </p>
      )}

      <ul className="space-y-2">
        {favorites.map((city) => (
          <li
            key={city.name + city.country}
            className="flex items-center justify-between gap-2 p-2 rounded-lg bg-gray-100 dark:bg-gray-700"
          >
            <button
              onClick={() => onSelect(city.name)}
              className="flex-1 text-start text-gray-900 dark:text-white hover:underline"
            >
              {city.name}، {city.country}
            </button>
            <button
              onClick={() => removeFavorite(city)}
              className="px-3 py-1 rounded-lg bg-red-500 text-white hover:bg-red-600"
            >
              مسح
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Favorites
