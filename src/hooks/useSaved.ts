import { useLocalStorage } from './useLocalStorage'

export function useSaved() {
  const [saved, setSaved] = useLocalStorage<string[]>('ai-hues-saved', [])

  const isSaved = (id: string) => saved.includes(id)

  const toggleSaved = (id: string) => {
    if (saved.includes(id)) {
      setSaved(saved.filter((s) => s !== id))
    } else {
      setSaved([...saved, id])
    }
  }

  return { saved, isSaved, toggleSaved }
}
