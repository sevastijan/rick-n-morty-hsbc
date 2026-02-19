import { useState, useCallback, useMemo } from 'react'
import {
  electricalSymbols,
  shuffleArray,
  type ElectricalSymbol,
} from '@/data/electricalSymbols'

type GameMode = 'menu' | 'quiz' | 'match' | 'results'
type CategoryFilter = ElectricalSymbol['category'] | 'all'

const CATEGORY_LABELS: Record<ElectricalSymbol['category'], string> = {
  passive: 'Elementy bierne',
  active: 'Elementy aktywne',
  source: 'Źródła',
  measurement: 'Pomiarowe',
  other: 'Inne',
}

/* ---------- Quiz Game ---------- */

interface QuizState {
  questions: {
    symbol: ElectricalSymbol
    options: string[]
  }[]
  current: number
  score: number
  answered: string | null
}

function buildQuiz(symbols: ElectricalSymbol[], count: number): QuizState {
  const pool = shuffleArray(symbols).slice(0, count)
  const allNames = symbols.map((s) => s.name)

  return {
    questions: pool.map((symbol) => {
      const wrong = shuffleArray(allNames.filter((n) => n !== symbol.name)).slice(0, 3)
      return {
        symbol,
        options: shuffleArray([symbol.name, ...wrong]),
      }
    }),
    current: 0,
    score: 0,
    answered: null,
  }
}

function QuizGame({
  symbols,
  onBack,
}: {
  symbols: ElectricalSymbol[]
  onBack: () => void
}) {
  const questionCount = Math.min(symbols.length, 10)
  const [state, setState] = useState(() => buildQuiz(symbols, questionCount))

  const q = state.questions[state.current]
  const isLast = state.current === state.questions.length - 1
  const isFinished = state.current >= state.questions.length

  const handleAnswer = (name: string) => {
    if (state.answered) return
    const correct = name === q.symbol.name
    setState((s) => ({
      ...s,
      answered: name,
      score: correct ? s.score + 1 : s.score,
    }))
  }

  const handleNext = () => {
    if (isLast) {
      setState((s) => ({ ...s, current: s.current + 1 }))
    } else {
      setState((s) => ({ ...s, current: s.current + 1, answered: null }))
    }
  }

  const handleRestart = () => setState(buildQuiz(symbols, questionCount))

  if (isFinished) {
    const pct = Math.round((state.score / state.questions.length) * 100)
    return (
      <div style={{ textAlign: 'center', padding: 24 }}>
        <h2 style={{ fontSize: 28, marginBottom: 8 }}>Wynik</h2>
        <div
          style={{
            fontSize: 64,
            fontWeight: 'bold',
            color: pct >= 70 ? '#16a34a' : pct >= 40 ? '#ca8a04' : '#dc2626',
            margin: '16px 0',
          }}
        >
          {pct}%
        </div>
        <p style={{ fontSize: 18, marginBottom: 24 }}>
          {state.score} / {state.questions.length} poprawnych odpowiedzi
        </p>
        <p style={{ fontSize: 16, marginBottom: 24, color: '#6b7280' }}>
          {pct === 100
            ? 'Doskonale! Znasz wszystkie symbole!'
            : pct >= 70
              ? 'Bardzo dobrze! Jeszcze trochę i będziesz ekspertem.'
              : pct >= 40
                ? 'Nieźle, ale warto powtórzyć materiał.'
                : 'Nie poddawaj się! Spróbuj ponownie.'}
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button onClick={handleRestart} style={btnPrimary}>
            Zagraj ponownie
          </button>
          <button onClick={onBack} style={btnSecondary}>
            Menu
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}
      >
        <button onClick={onBack} style={btnSecondary}>
          Wróć
        </button>
        <span style={{ fontWeight: 600, color: '#6b7280' }}>
          {state.current + 1} / {state.questions.length}
        </span>
        <span style={{ fontWeight: 600, color: '#2563eb' }}>
          Wynik: {state.score}
        </span>
      </div>

      {/* Progress bar */}
      <div
        style={{
          height: 6,
          background: '#e5e7eb',
          borderRadius: 3,
          marginBottom: 24,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${((state.current + 1) / state.questions.length) * 100}%`,
            background: '#2563eb',
            borderRadius: 3,
            transition: 'width 0.3s',
          }}
        />
      </div>

      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <p style={{ fontSize: 18, fontWeight: 600, marginBottom: 16 }}>
          Jaki to symbol?
        </p>
        <div
          style={{
            width: 200,
            height: 140,
            margin: '0 auto',
            border: '2px solid #e5e7eb',
            borderRadius: 12,
            padding: 16,
            background: '#fff',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {q.symbol.svg}
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
          maxWidth: 500,
          margin: '0 auto',
        }}
      >
        {q.options.map((opt) => {
          const isCorrect = opt === q.symbol.name
          const isSelected = opt === state.answered
          let bg = '#f3f4f6'
          let border = '2px solid #e5e7eb'
          let color = '#111827'

          if (state.answered) {
            if (isCorrect) {
              bg = '#dcfce7'
              border = '2px solid #16a34a'
              color = '#15803d'
            } else if (isSelected) {
              bg = '#fee2e2'
              border = '2px solid #dc2626'
              color = '#991b1b'
            }
          }

          return (
            <button
              key={opt}
              onClick={() => handleAnswer(opt)}
              disabled={!!state.answered}
              style={{
                padding: '14px 16px',
                borderRadius: 10,
                background: bg,
                border,
                color,
                fontWeight: 600,
                fontSize: 15,
                cursor: state.answered ? 'default' : 'pointer',
                transition: 'all 0.15s',
              }}
            >
              {opt}
            </button>
          )
        })}
      </div>

      {state.answered && (
        <div style={{ textAlign: 'center', marginTop: 16 }}>
          <p
            style={{
              fontSize: 14,
              color: '#6b7280',
              marginBottom: 12,
              fontStyle: 'italic',
            }}
          >
            {q.symbol.description}
          </p>
          <button onClick={handleNext} style={btnPrimary}>
            {isLast ? 'Zobacz wynik' : 'Następne pytanie'}
          </button>
        </div>
      )}
    </div>
  )
}

/* ---------- Match Game ---------- */

interface MatchCard {
  id: string
  type: 'symbol' | 'name'
  symbolId: string
  content: ElectricalSymbol | string
  matched: boolean
}

function buildMatchCards(symbols: ElectricalSymbol[], pairCount: number): MatchCard[] {
  const selected = shuffleArray(symbols).slice(0, pairCount)
  const cards: MatchCard[] = []

  selected.forEach((sym) => {
    cards.push({
      id: `sym-${sym.id}`,
      type: 'symbol',
      symbolId: sym.id,
      content: sym,
      matched: false,
    })
    cards.push({
      id: `name-${sym.id}`,
      type: 'name',
      symbolId: sym.id,
      content: sym.name,
      matched: false,
    })
  })

  return shuffleArray(cards)
}

function MatchGame({
  symbols,
  onBack,
}: {
  symbols: ElectricalSymbol[]
  onBack: () => void
}) {
  const pairCount = Math.min(symbols.length, 8)
  const [cards, setCards] = useState(() => buildMatchCards(symbols, pairCount))
  const [selected, setSelected] = useState<string | null>(null)
  const [moves, setMoves] = useState(0)
  const [matchedCount, setMatchedCount] = useState(0)
  const [wrongPair, setWrongPair] = useState<[string, string] | null>(null)

  const isFinished = matchedCount === pairCount

  const handleCardClick = (cardId: string) => {
    if (wrongPair) return
    const card = cards.find((c) => c.id === cardId)
    if (!card || card.matched || card.id === selected) return

    if (!selected) {
      setSelected(cardId)
      return
    }

    const firstCard = cards.find((c) => c.id === selected)!
    setMoves((m) => m + 1)

    if (firstCard.symbolId === card.symbolId && firstCard.type !== card.type) {
      // Match found
      setCards((prev) =>
        prev.map((c) =>
          c.symbolId === card.symbolId ? { ...c, matched: true } : c,
        ),
      )
      setMatchedCount((m) => m + 1)
      setSelected(null)
    } else {
      // Wrong match
      setWrongPair([selected, cardId])
      setTimeout(() => {
        setWrongPair(null)
        setSelected(null)
      }, 800)
    }
  }

  const handleRestart = () => {
    setCards(buildMatchCards(symbols, pairCount))
    setSelected(null)
    setMoves(0)
    setMatchedCount(0)
    setWrongPair(null)
  }

  if (isFinished) {
    return (
      <div style={{ textAlign: 'center', padding: 24 }}>
        <h2 style={{ fontSize: 28, marginBottom: 8 }}>Gratulacje!</h2>
        <p style={{ fontSize: 18, marginBottom: 8 }}>
          Dopasowano wszystkie {pairCount} par
        </p>
        <p style={{ fontSize: 16, color: '#6b7280', marginBottom: 24 }}>
          Liczba ruchów: <strong>{moves}</strong>
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <button onClick={handleRestart} style={btnPrimary}>
            Zagraj ponownie
          </button>
          <button onClick={onBack} style={btnSecondary}>
            Menu
          </button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}
      >
        <button onClick={onBack} style={btnSecondary}>
          Wróć
        </button>
        <span style={{ fontWeight: 600, color: '#6b7280' }}>
          Dopasowane: {matchedCount} / {pairCount}
        </span>
        <span style={{ fontWeight: 600, color: '#2563eb' }}>
          Ruchy: {moves}
        </span>
      </div>

      <p
        style={{
          textAlign: 'center',
          fontSize: 16,
          color: '#6b7280',
          marginBottom: 16,
        }}
      >
        Połącz symbol z jego nazwą. Kliknij najpierw jedną kartę, potem drugą.
      </p>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 10,
          maxWidth: 650,
          margin: '0 auto',
        }}
      >
        {cards.map((card) => {
          const isSelected = card.id === selected || wrongPair?.includes(card.id)
          const isWrong = wrongPair?.includes(card.id)

          return (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              disabled={card.matched}
              style={{
                padding: card.type === 'symbol' ? 8 : 12,
                minHeight: 90,
                borderRadius: 10,
                border: card.matched
                  ? '2px solid #16a34a'
                  : isWrong
                    ? '2px solid #dc2626'
                    : isSelected
                      ? '2px solid #2563eb'
                      : '2px solid #d1d5db',
                background: card.matched
                  ? '#dcfce7'
                  : isWrong
                    ? '#fee2e2'
                    : isSelected
                      ? '#dbeafe'
                      : '#fff',
                cursor: card.matched ? 'default' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: card.matched ? 0.6 : 1,
                transition: 'all 0.15s',
                fontSize: 14,
                fontWeight: card.type === 'name' ? 600 : 400,
              }}
            >
              {card.type === 'symbol' ? (
                <div style={{ width: '100%', maxWidth: 100, height: 60 }}>
                  {(card.content as ElectricalSymbol).svg}
                </div>
              ) : (
                <span>{card.content as string}</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

/* ---------- Browse / Learn Mode ---------- */

function BrowseMode({ symbols, onBack }: { symbols: ElectricalSymbol[]; onBack: () => void }) {
  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <button onClick={onBack} style={btnSecondary}>
          Wróć
        </button>
      </div>
      <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>
        Katalog symboli elektrycznych
      </h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: 16,
        }}
      >
        {symbols.map((sym) => (
          <div
            key={sym.id}
            style={{
              border: '1px solid #e5e7eb',
              borderRadius: 12,
              padding: 16,
              background: '#fff',
            }}
          >
            <div
              style={{
                width: 140,
                height: 100,
                margin: '0 auto 12px',
              }}
            >
              {sym.svg}
            </div>
            <h3 style={{ fontSize: 17, fontWeight: 700, marginBottom: 4 }}>
              {sym.name}
            </h3>
            <p style={{ fontSize: 13, color: '#6b7280', margin: 0 }}>
              {sym.description}
            </p>
            <span
              style={{
                display: 'inline-block',
                marginTop: 8,
                fontSize: 11,
                fontWeight: 600,
                padding: '2px 8px',
                borderRadius: 12,
                background: '#f3f4f6',
                color: '#6b7280',
              }}
            >
              {CATEGORY_LABELS[sym.category]}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Main Component ---------- */

export function ElectricalGame() {
  const [mode, setMode] = useState<GameMode>('menu')
  const [category, setCategory] = useState<CategoryFilter>('all')

  const filteredSymbols = useMemo(
    () =>
      category === 'all'
        ? electricalSymbols
        : electricalSymbols.filter((s) => s.category === category),
    [category],
  )

  const goMenu = useCallback(() => setMode('menu'), [])

  if (mode === 'quiz') {
    return (
      <GameContainer>
        <QuizGame symbols={filteredSymbols} onBack={goMenu} />
      </GameContainer>
    )
  }

  if (mode === 'match') {
    return (
      <GameContainer>
        <MatchGame symbols={filteredSymbols} onBack={goMenu} />
      </GameContainer>
    )
  }

  if (mode === 'results') {
    return (
      <GameContainer>
        <BrowseMode symbols={filteredSymbols} onBack={goMenu} />
      </GameContainer>
    )
  }

  // Menu
  return (
    <GameContainer>
      <div style={{ textAlign: 'center', paddingTop: 16 }}>
        <h2 style={{ fontSize: 28, fontWeight: 800, marginBottom: 4 }}>
          Symbole Elektryczne
        </h2>
        <p style={{ color: '#6b7280', marginBottom: 24, fontSize: 16 }}>
          Naucz się rozpoznawać symbole stosowane w schematach elektrycznych
        </p>

        {/* Category filter */}
        <div style={{ marginBottom: 28 }}>
          <p
            style={{
              fontSize: 14,
              fontWeight: 600,
              color: '#374151',
              marginBottom: 8,
            }}
          >
            Kategoria:
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
              justifyContent: 'center',
            }}
          >
            {(
              [
                ['all', 'Wszystkie'],
                ...Object.entries(CATEGORY_LABELS),
              ] as [CategoryFilter, string][]
            ).map(([key, label]) => {
              const count =
                key === 'all'
                  ? electricalSymbols.length
                  : electricalSymbols.filter((s) => s.category === key).length
              return (
                <button
                  key={key}
                  onClick={() => setCategory(key)}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 20,
                    border:
                      category === key
                        ? '2px solid #2563eb'
                        : '2px solid #e5e7eb',
                    background: category === key ? '#dbeafe' : '#fff',
                    color: category === key ? '#1d4ed8' : '#374151',
                    fontWeight: 600,
                    fontSize: 13,
                    cursor: 'pointer',
                  }}
                >
                  {label} ({count})
                </button>
              )
            })}
          </div>
        </div>

        {/* Game modes */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: 16,
            maxWidth: 750,
            margin: '0 auto',
          }}
        >
          <GameModeCard
            title="Quiz"
            description="Rozpoznaj symbol spośród 4 odpowiedzi. Sprawdź swoją wiedzę!"
            icon="?"
            color="#2563eb"
            disabled={filteredSymbols.length < 4}
            disabledReason="Potrzeba min. 4 symbole"
            onClick={() => setMode('quiz')}
          />
          <GameModeCard
            title="Dopasowanie"
            description="Połącz symbole z ich nazwami. Gra na pamięć i skojarzenia!"
            icon="="
            color="#7c3aed"
            disabled={filteredSymbols.length < 4}
            disabledReason="Potrzeba min. 4 symbole"
            onClick={() => setMode('match')}
          />
          <GameModeCard
            title="Katalog"
            description="Przeglądaj wszystkie symbole z opisami i kategoriami."
            icon="i"
            color="#059669"
            disabled={false}
            onClick={() => setMode('results')}
          />
        </div>

        <p
          style={{
            fontSize: 13,
            color: '#9ca3af',
            marginTop: 32,
          }}
        >
          {filteredSymbols.length} symboli w wybranej kategorii
        </p>
      </div>
    </GameContainer>
  )
}

/* ---------- Shared UI pieces ---------- */

function GameContainer({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        maxWidth: 800,
        margin: '0 auto',
        padding: '0 16px',
      }}
    >
      {children}
    </div>
  )
}

function GameModeCard({
  title,
  description,
  icon,
  color,
  disabled,
  disabledReason,
  onClick,
}: {
  title: string
  description: string
  icon: string
  color: string
  disabled: boolean
  disabledReason?: string
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: 24,
        borderRadius: 14,
        border: `2px solid ${disabled ? '#e5e7eb' : color}20`,
        background: disabled ? '#f9fafb' : '#fff',
        cursor: disabled ? 'not-allowed' : 'pointer',
        textAlign: 'left',
        opacity: disabled ? 0.6 : 1,
        transition: 'box-shadow 0.15s',
      }}
      onMouseOver={(e) => {
        if (!disabled)
          e.currentTarget.style.boxShadow = `0 4px 20px ${color}25`
      }}
      onMouseOut={(e) => {
        e.currentTarget.style.boxShadow = 'none'
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 12,
          background: `${color}15`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 24,
          fontWeight: 800,
          color,
          marginBottom: 12,
        }}
      >
        {icon}
      </div>
      <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 6, color: '#111827' }}>
        {title}
      </h3>
      <p style={{ fontSize: 14, color: '#6b7280', margin: 0, lineHeight: 1.5 }}>
        {description}
      </p>
      {disabled && disabledReason && (
        <p style={{ fontSize: 12, color: '#ef4444', marginTop: 8, margin: '8px 0 0' }}>
          {disabledReason}
        </p>
      )}
    </button>
  )
}

/* ---------- Button styles ---------- */

const btnPrimary: React.CSSProperties = {
  padding: '10px 24px',
  borderRadius: 8,
  border: 'none',
  background: '#2563eb',
  color: '#fff',
  fontWeight: 600,
  fontSize: 15,
  cursor: 'pointer',
}

const btnSecondary: React.CSSProperties = {
  padding: '8px 16px',
  borderRadius: 8,
  border: '2px solid #e5e7eb',
  background: '#fff',
  color: '#374151',
  fontWeight: 600,
  fontSize: 14,
  cursor: 'pointer',
}
