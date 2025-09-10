import { z } from 'zod'
import { Link, createFileRoute } from '@tanstack/react-router'
import { useQuery } from '@tanstack/react-query'
import { fetchCharacterById } from '@/api/rickAndMorty'

const ParamsSchema = z.object({ id: z.string().regex(/^\d+$/) })

export const Route = createFileRoute('/character/$id')({
  params: {
    parse: (raw) => ParamsSchema.parse(raw),
  },
  component: CharacterPage,
})

function CharacterPage() {
  const { id } = Route.useParams()
  const charId = Number(id)

  const q = useQuery({
    queryKey: ['character', charId],
    queryFn: ({ signal }) => fetchCharacterById(charId, signal),
  })

  if (q.isPending) return <div>Loading…</div>
  if (q.isError)
    return (
      <div style={{ color: 'crimson' }}>
        Failed to load: {(q.error as Error).message}
      </div>
    )

  const c = q.data
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Link to="/" search={{ page: 1, pageSize: 20, name: '', status: '' }}>
        ← Back
      </Link>

      <div style={{ display: 'flex', gap: 16 }}>
        <img
          src={c.image}
          alt={c.name}
          width={200}
          height={200}
          style={{ borderRadius: 12 }}
        />
        <div>
          <h2>{c.name}</h2>
          <p>
            <strong>Status:</strong> {c.status}
          </p>
          <p>
            <strong>Species:</strong> {c.species}
          </p>
          {c.type && (
            <p>
              <strong>Type:</strong> {c.type}
            </p>
          )}
          <p>
            <strong>Gender:</strong> {c.gender}
          </p>
          <p>
            <strong>Origin:</strong> {c.origin.name}
          </p>
          <p>
            <strong>Location:</strong> {c.location.name}
          </p>
          <p>
            <strong>Episodes:</strong> {c.episode.length}
          </p>
        </div>
      </div>
    </div>
  )
}
