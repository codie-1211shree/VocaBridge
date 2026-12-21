import React, { useState, useEffect } from 'react'
import { sounds } from '../../../utils/soundEffects'
import confetti from 'canvas-confetti'
import { RotateCcw, Sparkles } from 'lucide-react'

const CARDS_DATA = [
  { id: 1, pairId: 'rocket', emoji: '🚀', label: 'Rocket' },
  { id: 2, pairId: 'rocket', emoji: '🚀', label: 'Rocket' },
  { id: 3, pairId: 'dino', emoji: '🦖', label: 'Dino' },
  { id: 4, pairId: 'dino', emoji: '🦖', label: 'Dino' },
  { id: 5, pairId: 'unicorn', emoji: '🦄', label: 'Unicorn' },
  { id: 6, pairId: 'unicorn', emoji: '🦄', label: 'Unicorn' },
  { id: 7, pairId: 'star', emoji: '⭐', label: 'Star' },
  { id: 8, pairId: 'star', emoji: '⭐', label: 'Star' }
]

function shuffleArray(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

export default function MemoryMatch({ onEarnStar }) {
  const [cards, setCards] = useState(() => shuffleArray(CARDS_DATA))
  const [flippedIndices, setFlippedIndices] = useState([])
  const [matchedPairs, setMatchedPairs] = useState([])
  const [moves, setMoves] = useState(0)
  const [won, setWon] = useState(false)

  const handleCardClick = (idx) => {
    if (flippedIndices.length === 2) return
    if (flippedIndices.includes(idx)) return
    if (matchedPairs.includes(cards[idx].pairId)) return

    sounds.playPop()
    const nextFlipped = [...flippedIndices, idx]
    setFlippedIndices(nextFlipped)

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1)
      const firstCard = cards[nextFlipped[0]]
      const secondCard = cards[nextFlipped[1]]

      if (firstCard.pairId === secondCard.pairId) {
        // Match found!
        sounds.playStarChime()
        sounds.speakText(`Match! ${firstCard.label}!`)
        const newMatched = [...matchedPairs, firstCard.pairId]
        setMatchedPairs(newMatched)
        setFlippedIndices([])

        if (newMatched.length === 4) {
          // Completed game!
          setWon(true)
          sounds.playCheer()
          sounds.speakText('Fantastic memory! You found all matches!')
          if (onEarnStar) onEarnStar(5)
          try {
            confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } })
          } catch (e) {}
        }
      } else {
        // No match
        setTimeout(() => {
          sounds.playBoing()
          setFlippedIndices([])
        }, 900)
      }
    }
  }

  const handleRestart = () => {
    sounds.playClick()
    setCards(shuffleArray(CARDS_DATA))
    setFlippedIndices([])
    setMatchedPairs([])
    setMoves(0)
    setWon(false)
  }

  return (
    <div className="memory-container">
      <div className="memory-header-row">
        <div>
          <span className="memory-tag">🧠 Memory Match Quest</span>
          <h3 className="memory-title">
            {won ? '🎉 You Found All Pairs!' : 'Find the matching pairs!'}
          </h3>
        </div>
        <div className="memory-stats-group">
          <span className="moves-counter">Moves: <strong>{moves}</strong></span>
          <button type="button" onClick={handleRestart} className="btn-memory-restart">
            <RotateCcw size={16} /> New Game
          </button>
        </div>
      </div>

      <div className="cards-grid">
        {cards.map((card, idx) => {
          const isFlipped = flippedIndices.includes(idx)
          const isMatched = matchedPairs.includes(card.pairId)
          const showFace = isFlipped || isMatched

          return (
            <div
              key={idx}
              onClick={() => handleCardClick(idx)}
              className={`memory-card-wrap ${showFace ? 'card-revealed' : ''} ${isMatched ? 'card-matched' : ''}`}
            >
              <div className="card-face card-front">
                <span className="card-mystery-question">❓</span>
                <span className="card-pattern">✨</span>
              </div>
              <div className="card-face card-back">
                <span className="card-emoji-icon">{card.emoji}</span>
                <span className="card-label-text">{card.label}</span>
              </div>
            </div>
          )
        })}
      </div>

      <style>{`
        .memory-container {
          padding: 6px;
        }

        .memory-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #E8F4FD;
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 14px 18px;
          margin-bottom: 20px;
          box-shadow: 0 4px 0 #232946;
          flex-wrap: wrap;
          gap: 12px;
        }

        .memory-tag {
          font-family: var(--font-bubble);
          font-weight: 700;
          color: #1971C2;
          font-size: 0.85rem;
          text-transform: uppercase;
        }

        .memory-title {
          font-size: 1.4rem;
          font-weight: 800;
          color: #232946;
        }

        .memory-stats-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .moves-counter {
          font-family: var(--font-bubble);
          font-size: 1.05rem;
          font-weight: 700;
        }

        .btn-memory-restart {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #FFF;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 6px 14px;
          font-family: var(--font-bubble);
          font-weight: 700;
          cursor: pointer;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        @media (max-width: 500px) {
          .cards-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .memory-card-wrap {
          height: 120px;
          position: relative;
          cursor: pointer;
          perspective: 1000px;
          user-select: none;
        }

        .card-face {
          position: absolute;
          inset: 0;
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          transition: transform 0.3s ease, background-color 0.2s;
          backface-visibility: hidden;
          box-shadow: 0 5px 0 #232946;
        }

        .card-front {
          background: linear-gradient(135deg, #3A86FF 0%, #8338EC 100%);
          color: #FFF;
        }

        .card-front:hover {
          transform: translateY(-2px);
          box-shadow: 0 7px 0 #232946;
        }

        .card-mystery-question {
          font-size: 2.2rem;
          font-weight: 800;
        }

        .card-pattern {
          font-size: 0.9rem;
          opacity: 0.8;
        }

        .card-back {
          background: #FFFFFF;
          transform: rotateY(180deg);
        }

        .card-revealed .card-front {
          transform: rotateY(180deg);
        }

        .card-revealed .card-back {
          transform: rotateY(0deg);
        }

        .card-matched .card-back {
          background: #E6FCF5;
          border-color: #06D6A0;
          box-shadow: 0 4px 0 #06D6A0;
          animation: pulseGlow 1.2s infinite alternate;
        }

        .card-emoji-icon {
          font-size: 2.8rem;
          line-height: 1;
          margin-bottom: 4px;
        }

        .card-label-text {
          font-family: var(--font-bubble);
          font-size: 0.9rem;
          font-weight: 700;
          color: #232946;
        }
      `}</style>
    </div>
  )
}
