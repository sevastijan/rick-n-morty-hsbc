import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table'
import { Link } from '@tanstack/react-router'
import type { Character } from '@/api/rickAndMorty'

const ch = createColumnHelper<Character>()

const columns = [
  ch.display({
    id: 'avatar',
    header: () => null,
    cell: (ctx) => (
      <img
        src={ctx.row.original.image}
        width={48}
        height={48}
        alt={ctx.row.original.name}
        style={{ borderRadius: 8 }}
      />
    ),
    size: 60,
  }),
  ch.accessor('name', {
    header: 'Name',
    cell: (ctx) => (
      <Link to={'/character/$id'} params={{ id: String(ctx.row.original.id) }}>
        {ctx.getValue()}
      </Link>
    ),
  }),
  ch.accessor('status', { header: 'Status' }),
  ch.accessor('species', { header: 'Species' }),
  ch.display({
    id: 'origin',
    header: 'Origin',
    cell: (ctx) => ctx.row.original.origin.name,
  }),
  ch.display({
    id: 'location',
    header: 'Location',
    cell: (ctx) => ctx.row.original.location.name,
  }),
  ch.display({
    id: 'episodes',
    header: 'Ep.',
    cell: (ctx) => ctx.row.original.episode.length,
  }),
]

export function CharactersTable({ data }: { data: Array<Character> }) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          {table.getHeaderGroups().map((hg) => (
            <tr key={hg.id}>
              {hg.headers.map((h) => (
                <th
                  key={h.id}
                  style={{
                    textAlign: 'left',
                    borderBottom: '1px solid #ddd',
                    padding: 8,
                  }}
                >
                  {h.isPlaceholder
                    ? null
                    : flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  style={{ borderBottom: '1px solid #f0f0f0', padding: 8 }}
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
