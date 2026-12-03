import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useFavorites = create(
  persist(
    (set) => ({
      favorites: [],
      addFavorite: (city) =>
        set((state) => {
          const exists = state.favorites.some(
            (item) => item.name === city.name && item.country === city.country
          )
          if (exists) return state
          return { favorites: [...state.favorites, city] }
        }),
      removeFavorite: (city) =>
        set((state) => ({
          favorites: state.favorites.filter(
            (item) => !(item.name === city.name && item.country === city.country)
          ),
        })),
    }),
    { name: 'favorites' }
  )
)
