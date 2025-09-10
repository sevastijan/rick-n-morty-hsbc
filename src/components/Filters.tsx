export type FiltersProps = {
  name: string
  status: '' | 'alive' | 'dead' | 'unknown'
  pageSize: number
  onChange: (next: {
    name?: string
    status?: FiltersProps['status']
    pageSize?: number
  }) => void
  onClear: () => void
  onRefresh: () => void
}

export function Filters({
  name,
  status,
  pageSize,
  onChange,
  onClear,
  onRefresh,
}: FiltersProps) {
  return (
    <div
      style={{
        display: 'grid',
        gap: 8,
        gridTemplateColumns: '1fr 160px 140px auto auto',
      }}
    >
      <input
        placeholder="Filter by name"
        value={name}
        onChange={(e) => onChange({ name: e.currentTarget.value })}
      />
      <select
        value={status}
        onChange={(e) =>
          onChange({ status: e.currentTarget.value as FiltersProps['status'] })
        }
      >
        <option value="">Any status</option>
        <option value="alive">Alive</option>
        <option value="dead">Dead</option>
        <option value="unknown">Unknown</option>
      </select>
      <select
        value={pageSize}
        onChange={(e) => onChange({ pageSize: Number(e.currentTarget.value) })}
      >
        {[10, 20, 30, 40, 50].map((n) => (
          <option key={n} value={n}>
            {n} / page
          </option>
        ))}
      </select>
      <button onClick={onRefresh}>Refresh</button>
      <button onClick={onClear}>Clear</button>
    </div>
  )
}
