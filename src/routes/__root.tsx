import { Link, Outlet, createRootRoute } from '@tanstack/react-router'

export const Route = createRootRoute({
  component: RootComponent,
  errorComponent: ({ error }) => (
    <div style={{ padding: 16, color: 'crimson' }}>
      <h2>Route error</h2>
      <pre>{error instanceof Error ? error.message : String(error)}</pre>
    </div>
  ),
})

function RootComponent() {
  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: 16 }}>
      <nav
        style={{
          display: 'flex',
          gap: 16,
          alignItems: 'center',
          marginBottom: 16,
          paddingBottom: 12,
          borderBottom: '1px solid #e5e7eb',
        }}
      >
        <Link
          to="/"
          search={{ page: 1, pageSize: 20, name: '', status: '' }}
          style={{ fontWeight: 700, fontSize: 16, textDecoration: 'none', color: '#111827' }}
        >
          Rick & Morty
        </Link>
        <Link
          to="/electrical-game"
          style={{ fontWeight: 600, fontSize: 15, textDecoration: 'none', color: '#2563eb' }}
        >
          Symbole Elektryczne
        </Link>
      </nav>
      <Outlet />
    </div>
  )
}
