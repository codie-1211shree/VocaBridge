import React, { useState } from 'react'
import { sounds } from '../../../utils/soundEffects'
import confetti from 'canvas-confetti'
import { Volume2, Sparkles, CheckCircle2, RotateCcw } from 'lucide-react'

const ANIMALS = [
  { id: 'dog', name: 'Puppy Dog', sound: 'Woof woof! 🐶', color: '#FF6B6B', colorName: 'Red', emoji: '🐶' },
  { id: 'duck', name: 'Happy Duck', sound: 'Quack quack! 🦆', color: '#FCC419', colorName: 'Yellow', emoji: '🦆' },
  { id: 'frog', name: 'Jumping Frog', sound: 'Ribbit ribbit! 🐸', color: '#20C997', colorName: 'Green', emoji: '🐸' },
  { id: 'cat', name: 'Playful Cat', sound: 'Meow meow! 🐱', color: '#339AF0', colorName: 'Blue', emoji: '🐱' },
  { id: 'pig', name: 'Little Piggy', sound: 'Oink oink! 🐷', color: '#FF8787', colorName: 'Pink', emoji: '🐷' },
  { id: 'lion', name: 'Brave Lion', sound: 'Roar! I am king! 🦁', color: '#FF922B', colorName: 'Orange', emoji: '🦁' }
]

export default function AnimalColorSafari({ onEarnStar }) {
  const [targetIndex, setTargetIndex] = useState(0)
  const [bouncingId, setBouncingId] = useState(null)
  const [score, setScore] = useState(0)
  const [feedback, setFeedback] = useState('')

  const targetAnimal = ANIMALS[targetIndex]

  const askCurrentTarget = () => {
    sounds.speakText(`Can you find the ${targetAnimal.colorName} ${targetAnimal.name}?`)
  }

  const handleCardClick = (animal) => {
    setBouncingId(animal.id)
    sounds.playPop()

    if (animal.id === targetAnimal.id) {
      // Correct!
      sounds.playStarChime()
      sounds.speakText(`${animal.sound} Great job finding the ${animal.colorName} ${animal.name}!`)
      setFeedback(`🎉 Awesome! ${animal.sound}`)
      setScore((s) => s + 1)
      if (onEarnStar) onEarnStar(2)

      try {
        confetti({ particleCount: 35, spread: 50, origin: { y: 0.7 } })
      } catch (e) {}

      setTimeout(() => {
        setTargetIndex((prev) => (prev + 1) % ANIMALS.length)
        setFeedback('')
        setBouncingId(null)
      }, 1400)
    } else {
      // Soft try again
      sounds.playBoing()
      sounds.speakText(`That's the ${animal.name}! Try finding the ${targetAnimal.colorName} ${targetAnimal.name}!`)
      setFeedback(`That's ${animal.name}! Let's find the ${targetAnimal.colorName} one!`)
      setTimeout(() => {
        setBouncingId(null)
      }, 500)
    }
  }

  return (
    <div className="game-card-inner">
      <div className="game-mission-box" style={{ background: '#FFF9DB', borderColor: '#FCC419' }}>
        <div className="mission-content">
          <span className="mission-badge">🐣 Little Cubs Safari</span>
          <h3 className="mission-question">
            Find the <span style={{ color: targetAnimal.color, textDecoration: 'underline' }}>{targetAnimal.colorName} {targetAnimal.name}</span>!
          </h3>
          <p className="mission-hint">Tap on the animal card to listen and learn its color!</p>
        </div>
        <button type="button" onClick={askCurrentTarget} className="btn-sound-listen">
          <Volume2 size={20} /> Read to Me
        </button>
      </div>

      {feedback && <div className="feedback-banner">{feedback}</div>}

      <div className="animals-grid">
        {ANIMALS.map((animal) => {
          const isTarget = animal.id === targetAnimal.id
          const isBouncing = bouncingId === animal.id
          return (
            <div
              key={animal.id}
              onClick={() => handleCardClick(animal)}
              className={`animal-card ${isBouncing ? 'card-bounce' : ''}`}
              style={{
                borderColor: animal.color,
                background: `linear-gradient(180deg, #FFFFFF 60%, ${animal.color}25 100%)`
              }}
            >
              <div className="animal-emoji">{animal.emoji}</div>
              <h4 className="animal-name" style={{ color: animal.color }}>{animal.name}</h4>
              <span className="animal-color-tag" style={{ background: animal.color }}>
                {animal.colorName}
              </span>
              <p className="animal-sound-text">{animal.sound.split('!')[0]}!</p>
            </div>
          )
        })}
      </div>

      <div className="game-footer-bar">
        <span>⭐ Stars collected: <strong>{score * 2}</strong></span>
        <button
          type="button"
          onClick={() => {
            setTargetIndex((prev) => (prev + 1) % ANIMALS.length)
            sounds.playClick()
          }}
          className="btn-next-quest"
        >
          Next Animal ➡️
        </button>
      </div>

      <style>{`
        .game-card-inner {
          padding: 6px;
        }

        .game-mission-box {
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 16px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          margin-bottom: 20px;
          box-shadow: 0 4px 0 #232946;
          flex-wrap: wrap;
        }

        .mission-badge {
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.85rem;
          color: #E67700;
          text-transform: uppercase;
        }

        .mission-question {
          font-size: 1.5rem;
          font-weight: 800;
          color: #232946;
        }

        .mission-hint {
          font-size: 0.95rem;
          color: var(--text-medium);
          font-weight: 600;
        }

        .btn-sound-listen {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #FFFFFF;
          border: 3px solid #232946;
          border-radius: var(--radius-pill);
          padding: 10px 18px;
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 1rem;
          cursor: pointer;
          box-shadow: 0 4px 0 #232946;
          transition: transform 0.15s;
        }
        .btn-sound-listen:hover {
          transform: translateY(-2px);
        }

        .feedback-banner {
          background: #D3F9D8;
          border: 2px solid #2B8A3E;
          border-radius: var(--radius-sm);
          padding: 10px 16px;
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 1.1rem;
          color: #2B8A3E;
          text-align: center;
          margin-bottom: 16px;
          animation: popUp 0.2s ease;
        }

        .animals-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 16px;
          margin-bottom: 20px;
        }

        .animal-card {
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 18px 12px;
          text-align: center;
          cursor: pointer;
          box-shadow: 0 5px 0 #232946;
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.2s;
          user-select: none;
        }

        .animal-card:hover {
          transform: translateY(-4px) scale(1.02);
          box-shadow: 0 8px 0 #232946;
        }

        .card-bounce {
          animation: cardWobble 0.4s ease;
        }

        @keyframes cardWobble {
          0% { transform: scale(1); }
          50% { transform: scale(1.1) rotate(4deg); }
          100% { transform: scale(1); }
        }

        .animal-emoji {
          font-size: 3.5rem;
          margin-bottom: 8px;
          line-height: 1;
        }

        .animal-name {
          font-size: 1.15rem;
          font-weight: 800;
          margin-bottom: 6px;
        }

        .animal-color-tag {
          display: inline-block;
          color: #FFFFFF;
          border-radius: var(--radius-pill);
          padding: 2px 10px;
          font-size: 0.8rem;
          font-weight: 700;
          margin-bottom: 6px;
          border: 1.5px solid #232946;
        }

        .animal-sound-text {
          font-size: 0.85rem;
          color: var(--text-medium);
          font-weight: 600;
        }

        .game-footer-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 16px;
          background: #F8FAFC;
          border: 2px solid #E2E8F0;
          border-radius: var(--radius-md);
          font-family: var(--font-bubble);
          font-size: 1rem;
        }

        .btn-next-quest {
          background: #3A86FF;
          color: #FFF;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 6px 16px;
          font-family: var(--font-bubble);
          font-weight: 700;
          cursor: pointer;
        }
      `}</style>
    </div>
  )
}
