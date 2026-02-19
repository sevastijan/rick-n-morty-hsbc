import { createFileRoute } from '@tanstack/react-router'
import { ElectricalGame } from '@/components/ElectricalGame'

export const Route = createFileRoute('/electrical-game')({
  component: ElectricalGamePage,
})

function ElectricalGamePage() {
  return <ElectricalGame />
}
