import { useLocalStorage } from './useLocalStorage'

export function useRatings() {
  const [ratings, setRatings] = useLocalStorage<Record<string, number>>('ai-hues-ratings', {})

  const setRating = (id: string, rating: number) => {
    setRatings({ ...ratings, [id]: rating })
  }

  const getRating = (id: string) => ratings[id] || 0

  const getAverage = (_id: string) => {
    const allRatings = Object.values(ratings)
    if (allRatings.length === 0) return 0
    return allRatings.reduce((a, b) => a + b, 0) / allRatings.length
  }

  return { ratings, setRating, getRating, getAverage }
}
