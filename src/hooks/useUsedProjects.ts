import { useLocalStorage } from './useLocalStorage'

const BASE_COUNTS: Record<string, number> = {
  react: 2847,
  vue: 1923,
  nextjs: 1456,
  tailwindcss: 1234,
  'shadcn-ui': 987,
  express: 1567,
  fastapi: 1345,
  django: 1456,
  postgresql: 2134,
  mongodb: 987,
  docker: 3456,
  kubernetes: 2345,
  tensorflow: 1876,
  pytorch: 1654,
  langchain: 876,
  flutter: 1234,
  'react-native': 1098,
  supabase: 765,
  prisma: 654,
  redis: 1123,
  nuxt: 543,
  astro: 432,
  sveltekit: 321,
  bun: 567,
  vite: 876,
  zustand: 432,
  trpc: 345,
  threejs: 765,
  'framer-motion': 543,
  'openai-sdk': 432,
}

export function useUsedProjects() {
  const [used, setUsed] = useLocalStorage<Record<string, boolean>>('ai-hues-used', {})

  const isUsed = (id: string) => !!used[id]

  const toggleUsed = (id: string) => {
    setUsed({ ...used, [id]: !used[id] })
  }

  const count = Object.values(used).filter(Boolean).length

  const getProjectCount = (id: string) => {
    const baseCount = BASE_COUNTS[id] ?? Math.floor(Math.random() * 500) + 50
    return baseCount + (used[id] ? 1 : 0)
  }

  return { isUsed, toggleUsed, count, getProjectCount }
}
