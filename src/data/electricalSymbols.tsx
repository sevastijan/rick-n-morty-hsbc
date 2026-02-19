import type { ReactNode } from 'react'

export interface ElectricalSymbol {
  id: string
  name: string
  description: string
  category: 'passive' | 'active' | 'source' | 'measurement' | 'other'
  svg: ReactNode
}

const S = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 120 80" width="100%" height="100%">
    {children}
  </svg>
)

export const electricalSymbols: ElectricalSymbol[] = [
  {
    id: 'resistor',
    name: 'Rezystor',
    description: 'Element bierny ograniczający przepływ prądu',
    category: 'passive',
    svg: (
      <S>
        <line x1="10" y1="40" x2="30" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <rect x="30" y="28" width="60" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" rx="2" />
        <line x1="90" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'capacitor',
    name: 'Kondensator',
    description: 'Element bierny gromadzący ładunek elektryczny',
    category: 'passive',
    svg: (
      <S>
        <line x1="10" y1="40" x2="52" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <line x1="52" y1="18" x2="52" y2="62" stroke="currentColor" strokeWidth="2.5" />
        <line x1="68" y1="18" x2="68" y2="62" stroke="currentColor" strokeWidth="2.5" />
        <line x1="68" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'inductor',
    name: 'Cewka',
    description: 'Element bierny magazynujący energię w polu magnetycznym',
    category: 'passive',
    svg: (
      <S>
        <line x1="10" y1="40" x2="25" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <path
          d="M25,40 C25,28 35,28 35,40 C35,28 45,28 45,40 C45,28 55,28 55,40 C55,28 65,28 65,40 C65,28 75,28 75,40 C75,28 85,28 85,40 C85,28 95,28 95,40"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <line x1="95" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'diode',
    name: 'Dioda',
    description: 'Element półprzewodnikowy przepuszczający prąd w jednym kierunku',
    category: 'active',
    svg: (
      <S>
        <line x1="10" y1="40" x2="42" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <polygon points="42,22 42,58 72,40" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="72" y1="22" x2="72" y2="58" stroke="currentColor" strokeWidth="2.5" />
        <line x1="72" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'led',
    name: 'Dioda LED',
    description: 'Dioda elektroluminescencyjna emitująca światło',
    category: 'active',
    svg: (
      <S>
        <line x1="10" y1="40" x2="42" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <polygon points="42,22 42,58 72,40" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="72" y1="22" x2="72" y2="58" stroke="currentColor" strokeWidth="2.5" />
        <line x1="72" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <line x1="62" y1="18" x2="74" y2="8" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrow)" />
        <line x1="70" y1="20" x2="82" y2="10" stroke="currentColor" strokeWidth="2" markerEnd="url(#arrow)" />
        <defs>
          <marker id="arrow" viewBox="0 0 6 6" refX="5" refY="3" markerWidth="5" markerHeight="5" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="currentColor" />
          </marker>
        </defs>
      </S>
    ),
  },
  {
    id: 'npn-transistor',
    name: 'Tranzystor NPN',
    description: 'Tranzystor bipolarny typu NPN',
    category: 'active',
    svg: (
      <S>
        <circle cx="60" cy="40" r="22" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="10" y1="40" x2="38" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <line x1="38" y1="24" x2="38" y2="56" stroke="currentColor" strokeWidth="3" />
        <line x1="38" y1="30" x2="72" y2="18" stroke="currentColor" strokeWidth="2.5" />
        <line x1="38" y1="50" x2="72" y2="62" stroke="currentColor" strokeWidth="2.5" />
        <line x1="72" y1="18" x2="72" y2="8" stroke="currentColor" strokeWidth="2.5" />
        <line x1="72" y1="62" x2="72" y2="72" stroke="currentColor" strokeWidth="2.5" />
        <polygon points="62,60 72,62 66,52" fill="currentColor" />
      </S>
    ),
  },
  {
    id: 'battery',
    name: 'Bateria',
    description: 'Źródło napięcia stałego (ogniwo)',
    category: 'source',
    svg: (
      <S>
        <line x1="10" y1="40" x2="44" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <line x1="44" y1="18" x2="44" y2="62" stroke="currentColor" strokeWidth="2.5" />
        <line x1="52" y1="28" x2="52" y2="52" stroke="currentColor" strokeWidth="1.5" />
        <line x1="60" y1="18" x2="60" y2="62" stroke="currentColor" strokeWidth="2.5" />
        <line x1="68" y1="28" x2="68" y2="52" stroke="currentColor" strokeWidth="1.5" />
        <line x1="76" y1="18" x2="76" y2="62" stroke="currentColor" strokeWidth="2.5" />
        <line x1="76" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <text x="42" y="14" fontSize="10" fill="currentColor" textAnchor="middle">+</text>
        <text x="78" y="14" fontSize="10" fill="currentColor" textAnchor="middle">-</text>
      </S>
    ),
  },
  {
    id: 'switch',
    name: 'Przełącznik',
    description: 'Element do zamykania i otwierania obwodu',
    category: 'other',
    svg: (
      <S>
        <line x1="10" y1="45" x2="40" y2="45" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="42" cy="45" r="3" fill="currentColor" />
        <line x1="42" y1="45" x2="78" y2="25" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="80" cy="45" r="3" fill="currentColor" />
        <line x1="80" y1="45" x2="110" y2="45" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'ground',
    name: 'Uziemienie',
    description: 'Połączenie z potencjałem odniesienia (masą)',
    category: 'other',
    svg: (
      <S>
        <line x1="60" y1="10" x2="60" y2="35" stroke="currentColor" strokeWidth="2.5" />
        <line x1="38" y1="35" x2="82" y2="35" stroke="currentColor" strokeWidth="2.5" />
        <line x1="44" y1="45" x2="76" y2="45" stroke="currentColor" strokeWidth="2.5" />
        <line x1="50" y1="55" x2="70" y2="55" stroke="currentColor" strokeWidth="2.5" />
        <line x1="56" y1="65" x2="64" y2="65" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'fuse',
    name: 'Bezpiecznik',
    description: 'Element zabezpieczający obwód przed przeciążeniem',
    category: 'other',
    svg: (
      <S>
        <line x1="10" y1="40" x2="30" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <rect x="30" y="28" width="60" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" rx="2" />
        <line x1="35" y1="40" x2="85" y2="40" stroke="currentColor" strokeWidth="1.5" />
        <line x1="90" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'transformer',
    name: 'Transformator',
    description: 'Urządzenie do zmiany poziomu napięcia przemiennego',
    category: 'passive',
    svg: (
      <S>
        <path
          d="M25,10 C25,10 35,10 35,18 C35,26 25,26 25,34 C25,42 35,42 35,50 C35,58 25,58 25,66"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <line x1="56" y1="8" x2="56" y2="68" stroke="currentColor" strokeWidth="2" />
        <line x1="64" y1="8" x2="64" y2="68" stroke="currentColor" strokeWidth="2" />
        <path
          d="M85,10 C85,10 95,10 95,18 C95,26 85,26 85,34 C85,42 95,42 95,50 C95,58 85,58 85,66"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        <line x1="10" y1="10" x2="25" y2="10" stroke="currentColor" strokeWidth="2.5" />
        <line x1="10" y1="66" x2="25" y2="66" stroke="currentColor" strokeWidth="2.5" />
        <line x1="95" y1="10" x2="110" y2="10" stroke="currentColor" strokeWidth="2.5" />
        <line x1="95" y1="66" x2="110" y2="66" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'motor',
    name: 'Silnik',
    description: 'Maszyna elektryczna zamieniająca energię elektryczną w mechaniczną',
    category: 'other',
    svg: (
      <S>
        <line x1="10" y1="40" x2="30" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="60" cy="40" r="26" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <text x="60" y="47" fontSize="28" fontWeight="bold" fill="currentColor" textAnchor="middle">M</text>
        <line x1="86" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'lamp',
    name: 'Żarówka',
    description: 'Odbiornik zamieniający energię elektryczną w światło',
    category: 'other',
    svg: (
      <S>
        <line x1="10" y1="40" x2="34" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="60" cy="40" r="22" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="44" y1="24" x2="76" y2="56" stroke="currentColor" strokeWidth="2" />
        <line x1="76" y1="24" x2="44" y2="56" stroke="currentColor" strokeWidth="2" />
        <line x1="82" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'ammeter',
    name: 'Amperomierz',
    description: 'Przyrząd do pomiaru natężenia prądu',
    category: 'measurement',
    svg: (
      <S>
        <line x1="10" y1="40" x2="34" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="60" cy="40" r="22" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <text x="60" y="48" fontSize="28" fontWeight="bold" fill="currentColor" textAnchor="middle">A</text>
        <line x1="82" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'voltmeter',
    name: 'Woltomierz',
    description: 'Przyrząd do pomiaru napięcia',
    category: 'measurement',
    svg: (
      <S>
        <line x1="10" y1="40" x2="34" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="60" cy="40" r="22" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <text x="60" y="48" fontSize="28" fontWeight="bold" fill="currentColor" textAnchor="middle">V</text>
        <line x1="82" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'ac-source',
    name: 'Źródło AC',
    description: 'Źródło prądu przemiennego',
    category: 'source',
    svg: (
      <S>
        <line x1="10" y1="40" x2="34" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="60" cy="40" r="22" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <path d="M48,40 C50,30 56,30 58,40 C60,50 66,50 68,40" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="82" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'potentiometer',
    name: 'Potencjometr',
    description: 'Rezystor nastawny z trzema wyprowadzeniami',
    category: 'passive',
    svg: (
      <S>
        <line x1="10" y1="48" x2="30" y2="48" stroke="currentColor" strokeWidth="2.5" />
        <rect x="30" y="36" width="60" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" rx="2" />
        <line x1="90" y1="48" x2="110" y2="48" stroke="currentColor" strokeWidth="2.5" />
        <line x1="60" y1="10" x2="60" y2="36" stroke="currentColor" strokeWidth="2.5" />
        <polygon points="54,34 66,34 60,40" fill="currentColor" />
      </S>
    ),
  },
  {
    id: 'zener-diode',
    name: 'Dioda Zenera',
    description: 'Dioda stabilizacyjna pracująca w kierunku zaporowym',
    category: 'active',
    svg: (
      <S>
        <line x1="10" y1="40" x2="42" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <polygon points="42,22 42,58 72,40" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="72" y1="22" x2="72" y2="58" stroke="currentColor" strokeWidth="2.5" />
        <line x1="72" y1="22" x2="65" y2="18" stroke="currentColor" strokeWidth="2.5" />
        <line x1="72" y1="58" x2="79" y2="62" stroke="currentColor" strokeWidth="2.5" />
        <line x1="72" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
      </S>
    ),
  },
  {
    id: 'pnp-transistor',
    name: 'Tranzystor PNP',
    description: 'Tranzystor bipolarny typu PNP',
    category: 'active',
    svg: (
      <S>
        <circle cx="60" cy="40" r="22" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="10" y1="40" x2="38" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <line x1="38" y1="24" x2="38" y2="56" stroke="currentColor" strokeWidth="3" />
        <line x1="38" y1="30" x2="72" y2="18" stroke="currentColor" strokeWidth="2.5" />
        <line x1="38" y1="50" x2="72" y2="62" stroke="currentColor" strokeWidth="2.5" />
        <line x1="72" y1="18" x2="72" y2="8" stroke="currentColor" strokeWidth="2.5" />
        <line x1="72" y1="62" x2="72" y2="72" stroke="currentColor" strokeWidth="2.5" />
        <polygon points="48,32 38,30 44,40" fill="currentColor" />
      </S>
    ),
  },
  {
    id: 'electrolytic-capacitor',
    name: 'Kondensator elektrolityczny',
    description: 'Kondensator spolaryzowany o dużej pojemności',
    category: 'passive',
    svg: (
      <S>
        <line x1="10" y1="40" x2="50" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <line x1="50" y1="18" x2="50" y2="62" stroke="currentColor" strokeWidth="2.5" />
        <path d="M66,18 C58,30 58,50 66,62" fill="none" stroke="currentColor" strokeWidth="2.5" />
        <line x1="66" y1="40" x2="110" y2="40" stroke="currentColor" strokeWidth="2.5" />
        <text x="40" y="16" fontSize="12" fontWeight="bold" fill="currentColor" textAnchor="middle">+</text>
      </S>
    ),
  },
]

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}
