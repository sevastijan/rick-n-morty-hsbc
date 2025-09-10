import { Outlet, createRootRoute } from '@tanstack/react-router'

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
      <h1>Rick & Morty Characters</h1>
      <Outlet />
    </div>
  )
}
