import { z } from 'zod'
import {
  keepPreviousData,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'
import type { CharacterFilters } from '@/api/rickAndMorty'
import { fetchCharactersAggregated } from '@/api/rickAndMorty'
import { CharactersTable } from '@/components/CharactersTable'
import { Pagination } from '@/components/Pagination'
import { Filters } from '@/components/Filters'

const SearchSchema = z.object({
  page: z.coerce.number().int().positive().catch(1),
  pageSize: z.coerce.number().int().positive().catch(20),
  name: z.string().catch(''),
  status: z.enum(['', 'alive', 'dead', 'unknown']).catch(''),
})

export const Route = createFileRoute('/')({
  validateSearch: (search) => SearchSchema.parse(search),
  component: IndexPage,
})

function IndexPage() {
  const queryClient = useQueryClient()
  const { page, pageSize, name, status } = Route.useSearch()
  const navigate = Route.useNavigate()

  const filters: CharacterFilters = { name, status }

  const q = useQuery({
    queryKey: ['characters', { page, pageSize, filters }],
    queryFn: ({ signal }) =>
      fetchCharactersAggregated({ page, pageSize, filters }, signal),
    placeholderData: keepPreviousData,
  })

  const onChange = (next: {
    name?: string
    status?: CharacterFilters['status']
    pageSize?: number
  }) => {
    navigate({
      to: '.',
      replace: true,
      search: (prev) => ({
        ...prev,
        ...(next.name !== undefined ? { name: next.name } : {}),
        ...(next.status !== undefined ? { status: next.status } : {}),
        ...(next.pageSize !== undefined ? { pageSize: next.pageSize } : {}),
        page: 1,
      }),
    })
  }

  const onClear = () =>
    navigate({
      to: '.',
      replace: true,
      search: () => ({ page: 1, pageSize: 20, name: '', status: '' }),
    })

  const onRefresh = () => {
    void queryClient.invalidateQueries({
      queryKey: ['characters', { page, pageSize, filters }],
    })
  }

  const onPageChange = (nextPage: number) =>
    navigate({
      to: '.',
      replace: true,
      search: (prev) => ({ ...prev, page: nextPage }),
    })

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Filters
        name={name}
        status={status}
        pageSize={pageSize}
        onChange={onChange}
        onClear={onClear}
        onRefresh={onRefresh}
      />

      {q.isPending ? (
        <div>Loading…</div>
      ) : q.isError ? (
        <div role="alert" style={{ color: 'crimson' }}>
          <strong>Failed to load:</strong> {(q.error as Error).message}
          <div>
            <button onClick={onRefresh}>Retry</button>
          </div>
        </div>
      ) : (
        <>
          <CharactersTable data={q.data.rows} />
          <Pagination
            page={page}
            pageSize={pageSize}
            totalCount={q.data.totalCount}
            onPageChange={onPageChange}
          />
        </>
      )}
    </div>
  )
}
