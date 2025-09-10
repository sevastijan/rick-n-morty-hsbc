import { z } from 'zod'

const CharacterSchema = z.object({
  id: z.number(),
  name: z.string(),
  status: z.enum(['Alive', 'Dead', 'unknown']),
  species: z.string(),
  type: z.string(),
  gender: z.string(),
  origin: z.object({ name: z.string(), url: z.string() }),
  location: z.object({ name: z.string(), url: z.string() }),
  image: z.string().url(),
  episode: z.array(z.string().url()),
  url: z.string().url(),
  created: z.string(),
})

const InfoSchema = z.object({
  count: z.number(),
  pages: z.number(),
  next: z.string().nullable(),
  prev: z.string().nullable(),
})

const CharactersPageSchema = z.object({
  info: InfoSchema,
  results: z.array(CharacterSchema),
})

export type Character = z.infer<typeof CharacterSchema>

export type CharacterFilters = {
  name?: string
  status?: 'alive' | 'dead' | 'unknown' | ''
}

export type ListQuery = {
  page: number
  pageSize: number
  filters: CharacterFilters
}

async function safeFetch(url: string, signal?: AbortSignal): Promise<Response> {
  const res = await fetch(url, { signal })
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`HTTP ${res.status} for ${url}: ${text}`)
  }
  return res
}

const PAGE_SIZE_API = 20
const API = 'https://rickandmortyapi.com/api'

export async function fetchCharactersPageFromApi(
  apiPage: number,
  filters: CharacterFilters,
  signal?: AbortSignal,
) {
  const p = new URL(`${API}/character`)

  p.searchParams.set('page', String(apiPage))
  if (filters.name && filters.name.trim().length > 0)
    p.searchParams.set('name', filters.name.trim())
  if (filters.status) p.searchParams.set('status', filters.status)

  const res = await safeFetch(p.toString(), signal)
  const json = await res.json()

  return CharactersPageSchema.parse(json)
}

export type AggregatedCharacters = {
  totalCount: number
  rows: Array<Character>
}

export async function fetchCharactersAggregated(
  { page, pageSize, filters }: ListQuery,
  signal?: AbortSignal,
): Promise<AggregatedCharacters> {
  if (page < 1) throw new Error('page must be >= 1')
  if (pageSize < 1) throw new Error('pageSize must be >= 1')

  const globalOffsetStart = (page - 1) * pageSize
  const firstApiPage = Math.floor(globalOffsetStart / PAGE_SIZE_API) + 1

  const first = await fetchCharactersPageFromApi(firstApiPage, filters, signal)
  const totalCount = first.info.count

  if (totalCount === 0) return { totalCount: 0, rows: [] }

  const globalEndExclusive = Math.min(totalCount, globalOffsetStart + pageSize)
  const neededCount = globalEndExclusive - globalOffsetStart

  const lastApiIndex = Math.floor((globalEndExclusive - 1) / PAGE_SIZE_API)
  const lastApiPage = lastApiIndex + 1

  const apiPages: Array<number> = []
  for (let p = firstApiPage; p <= lastApiPage; p++) apiPages.push(p)

  const others = await Promise.all(
    apiPages
      .slice(1)
      .map((p) => fetchCharactersPageFromApi(p, filters, signal)),
  )

  const combined = [first, ...others].flatMap((pg) => pg.results)

  const startInCombined = globalOffsetStart - (firstApiPage - 1) * PAGE_SIZE_API
  const rows = combined.slice(startInCombined, startInCombined + neededCount)

  return { totalCount, rows }
}

export async function fetchCharacterById(
  id: number,
  signal?: AbortSignal,
): Promise<Character> {
  const res = await safeFetch(`${API}/character/${id}`, signal)
  const json = await res.json()
  return CharacterSchema.parse(json)
}
