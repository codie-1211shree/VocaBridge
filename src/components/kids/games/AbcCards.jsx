import React, { useState } from 'react'
import { sounds } from '../../../utils/soundEffects'
import { Volume2, Sparkles } from 'lucide-react'

const LETTERS = [
  { letter: 'A', word: 'Apple', emoji: '🍎', color: '#FF6B6B', sound: 'A is for Apple!' },
  { letter: 'B', word: 'Bear', emoji: '🐻', color: '#845EC2', sound: 'B is for Bear!' },
  { letter: 'C', word: 'Cat', emoji: '🐱', color: '#FF9671', sound: 'C is for Cat!' },
  { letter: 'D', word: 'Dolphin', emoji: '🐬', color: '#0081CF', sound: 'D is for Dolphin!' },
  { letter: 'E', word: 'Elephant', emoji: '🐘', color: '#4B4453', sound: 'E is for Elephant!' },
  { letter: 'F', word: 'Fish', emoji: '🐠', color: '#00C9A7', sound: 'F is for Fish!' },
  { letter: 'G', word: 'Grapes', emoji: '🍇', color: '#845EC2', sound: 'G is for Grapes!' },
  { letter: 'H', word: 'Heart', emoji: '💖', color: '#FF80BF', sound: 'H is for Heart!' }
]

export default function AbcCards({ onEarnStar }) {
  const [activeLetter, setActiveLetter] = useState(LETTERS[0])
  const [learnedCount, setLearnedCount] = useState(1)

  const handleCardClick = (item) => {
    setActiveLetter(item)
    sounds.playPop()
    sounds.speakText(`${item.letter}! ${item.sound}`)
    if (onEarnStar) onEarnStar(1)
    setLearnedCount((c) => Math.min(LETTERS.length, c + 1))
  }

  return (
    <div className="abc-container">
      <div className="abc-hero-card" style={{ borderColor: activeLetter.color, background: `${activeLetter.color}15` }}>
        <div className="abc-hero-letter" style={{ color: activeLetter.color }}>
          {activeLetter.letter}
        </div>
        <div className="abc-hero-emoji">{activeLetter.emoji}</div>
        <div className="abc-hero-info">
          <h3 className="abc-hero-word">{activeLetter.word}</h3>
          <p className="abc-hero-phrase">"{activeLetter.sound}"</p>
          <button
            type="button"
            onClick={() => sounds.speakText(activeLetter.sound)}
            className="btn-bubble btn-bubble-yellow btn-abc-listen"
          >
            <Volume2 size={20} /> Listen to Phonics
          </button>
        </div>
      </div>

      <p className="abc-prompt">Tap any letter card below to explore its sound!</p>

      <div className="abc-grid">
        {LETTERS.map((item) => {
          const isSelected = item.letter === activeLetter.letter
          return (
            <button
              key={item.letter}
              type="button"
              onClick={() => handleCardClick(item)}
              className={`abc-letter-btn ${isSelected ? 'abc-btn-active' : ''}`}
              style={{
                borderColor: isSelected ? item.color : '#232946',
                background: isSelected ? `${item.color}25` : '#FFFFFF'
              }}
            >
              <span className="abc-badge" style={{ background: item.color }}>{item.letter}</span>
              <span className="abc-mini-emoji">{item.emoji}</span>
              <span className="abc-mini-word">{item.word}</span>
            </button>
          )
        })}
      </div>

      <style>{`
        .abc-container {
          padding: 6px;
        }

        .abc-hero-card {
          border: 4px solid #232946;
          border-radius: var(--radius-lg);
          padding: 24px;
          display: flex;
          align-items: center;
          justify-content: space-around;
          box-shadow: 0 6px 0 #232946;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 16px;
        }

        .abc-hero-letter {
          font-family: var(--font-bubble);
          font-size: 5rem;
          font-weight: 800;
          line-height: 1;
          text-shadow: 3px 3px 0 #232946;
        }

        .abc-hero-emoji {
          font-size: 4.5rem;
          animation: mascotBob 3s ease-in-out infinite;
        }

        .abc-hero-info {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
        }

        .abc-hero-word {
          font-family: var(--font-bubble);
          font-size: 2.2rem;
          font-weight: 800;
          color: #232946;
        }

        .abc-hero-phrase {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-medium);
        }

        .btn-abc-listen {
          padding: 10px 20px;
          font-size: 0.95rem;
          margin-top: 6px;
        }

        .abc-prompt {
          font-family: var(--font-bubble);
          font-size: 1.1rem;
          font-weight: 700;
          text-align: center;
          margin-bottom: 14px;
          color: var(--text-dark);
        }

        .abc-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 12px;
        }

        .abc-letter-btn {
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 14px 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          box-shadow: 0 4px 0 #232946;
          transition: transform 0.15s, box-shadow 0.15s;
        }

        .abc-letter-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 0 #232946;
        }

        .abc-btn-active {
          transform: translateY(-4px);
          box-shadow: 0 8px 0 #232946;
        }

        .abc-badge {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 2px solid #232946;
          color: #FFF;
          font-family: var(--font-bubble);
          font-size: 1.2rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .abc-mini-emoji {
          font-size: 2rem;
        }

        .abc-mini-word {
          font-family: var(--font-bubble);
          font-size: 0.95rem;
          font-weight: 700;
          color: #232946;
        }
      `}</style>
    </div>
  )
}
