import React, { useState } from 'react'
import { sounds } from '../../../utils/soundEffects'
import confetti from 'canvas-confetti'
import { Volume2, Sparkles, Heart } from 'lucide-react'

const MATH_QUESTIONS = [
  {
    text: 'Help! The Monster wants 3 Apples and 2 Bananas! How many fruits in total?',
    fruitsA: { emoji: '🍎', count: 3, label: '3 Apples' },
    fruitsB: { emoji: '🍌', count: 2, label: '2 Bananas' },
    operation: '+',
    answer: 5,
    options: [4, 5, 6, 7]
  },
  {
    text: 'The Monster has 6 Strawberries and eats 2! How many are left?',
    fruitsA: { emoji: '🍓', count: 6, label: '6 Strawberries' },
    fruitsB: { emoji: '🍓', count: 2, label: 'Eats 2' },
    operation: '-',
    answer: 4,
    options: [2, 3, 4, 5]
  },
  {
    text: 'Monster Party! 4 Pineapples plus 4 Oranges! How many fruits?',
    fruitsA: { emoji: '🍍', count: 4, label: '4 Pineapples' },
    fruitsB: { emoji: '🍊', count: 4, label: '4 Oranges' },
    operation: '+',
    answer: 8,
    options: [6, 7, 8, 9]
  },
  {
    text: 'There are 7 Watermelons in the basket. Monster gives 3 to friends. How many remain?',
    fruitsA: { emoji: '🍉', count: 7, label: '7 Melons' },
    fruitsB: { emoji: '🍉', count: 3, label: 'Gives 3' },
    operation: '-',
    answer: 4,
    options: [3, 4, 5, 6]
  }
]

export default function MonsterMath({ onEarnStar }) {
  const [qIndex, setQIndex] = useState(0)
  const [isEating, setIsEating] = useState(false)
  const [streak, setStreak] = useState(0)
  const [feedback, setFeedback] = useState('')

  const currentQ = MATH_QUESTIONS[qIndex]

  const askVoice = () => {
    sounds.speakText(currentQ.text)
  }

  const handleSelectOption = (opt) => {
    sounds.playClick()
    if (opt === currentQ.answer) {
      // Correct!
      sounds.playStarChime()
      setIsEating(true)
      setFeedback('🎉 NOM NOM NOM! Delicious math! Correct!')
      sounds.speakText(`Nom nom nom! That's correct! ${currentQ.answer}!`)
      setStreak((s) => s + 1)
      if (onEarnStar) onEarnStar(3)

      try {
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } })
      } catch (e) {}

      setTimeout(() => {
        setIsEating(false)
        setFeedback('')
        setQIndex((prev) => (prev + 1) % MATH_QUESTIONS.length)
      }, 1500)
    } else {
      sounds.playBoing()
      sounds.speakText('Oops, let us count the yummy fruits together!')
      setFeedback('Count the fruits on the screen and try again! 🍓')
    }
  }

  return (
    <div className="monster-math-box">
      {/* Monster banner */}
      <div className="monster-arena">
        <div className={`monster-avatar ${isEating ? 'monster-chewing' : 'mascot-bob'}`}>
          {isEating ? '😋' : '👾'}
          {isEating && <span className="munch-bubble">YUM! ❤️</span>}
        </div>
        <div className="speech-bubble monster-bubble">
          <p className="monster-question-text">{currentQ.text}</p>
          <button type="button" onClick={askVoice} className="btn-read-aloud">
            <Volume2 size={16} /> Read Question
          </button>
        </div>
      </div>

      {/* Visual Fruit Counters */}
      <div className="fruit-counter-stage">
        <div className="fruit-group">
          <div className="fruit-items">
            {Array.from({ length: currentQ.fruitsA.count }).map((_, i) => (
              <span key={i} className="bouncing-fruit">{currentQ.fruitsA.emoji}</span>
            ))}
          </div>
          <span className="fruit-label">{currentQ.fruitsA.label}</span>
        </div>

        <span className="math-operator-sign">{currentQ.operation}</span>

        <div className="fruit-group">
          <div className="fruit-items">
            {Array.from({ length: currentQ.fruitsB.count }).map((_, i) => (
              <span key={i} className="bouncing-fruit">{currentQ.fruitsB.emoji}</span>
            ))}
          </div>
          <span className="fruit-label">{currentQ.fruitsB.label}</span>
        </div>
      </div>

      {feedback && <div className="math-feedback-text">{feedback}</div>}

      {/* Answer Options */}
      <div className="options-grid">
        {currentQ.options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => handleSelectOption(opt)}
            className="btn-bubble btn-bubble-yellow answer-choice-btn"
          >
            {opt}
          </button>
        ))}
      </div>

      <div className="math-footer">
        <span>Streak: <strong>{streak} 🔥</strong></span>
        <span>Question <strong>{qIndex + 1}</strong> of {MATH_QUESTIONS.length}</span>
      </div>

      <style>{`
        .monster-math-box {
          padding: 6px;
        }

        .monster-arena {
          display: flex;
          align-items: center;
          gap: 18px;
          margin-bottom: 20px;
        }

        @media (max-width: 580px) {
          .monster-arena {
            flex-direction: column;
            text-align: center;
          }
        }

        .monster-avatar {
          font-size: 4.8rem;
          line-height: 1;
          position: relative;
          user-select: none;
        }

        .monster-chewing {
          animation: monsterMunch 0.3s infinite alternate;
        }

        @keyframes monsterMunch {
          from { transform: scale(1) rotate(-5deg); }
          to { transform: scale(1.15) rotate(5deg); }
        }

        .munch-bubble {
          position: absolute;
          top: -10px;
          right: -20px;
          background: #FF6B6B;
          color: #FFF;
          font-family: var(--font-bubble);
          font-size: 0.8rem;
          padding: 3px 8px;
          border-radius: var(--radius-pill);
          border: 2px solid #232946;
        }

        .monster-bubble {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 8px;
        }

        .monster-question-text {
          font-family: var(--font-bubble);
          font-size: 1.25rem;
          font-weight: 700;
          color: #232946;
        }

        .btn-read-aloud {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: #FFF;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 4px 12px;
          font-family: var(--font-bubble);
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
        }

        .fruit-counter-stage {
          background: #F8FAFC;
          border: 3px solid #232946;
          border-radius: var(--radius-lg);
          padding: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 24px;
          margin-bottom: 20px;
          box-shadow: inset 0 4px 10px rgba(0,0,0,0.04);
        }

        .fruit-group {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .fruit-items {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          max-width: 140px;
          justify-content: center;
        }

        .bouncing-fruit {
          font-size: 2.2rem;
          line-height: 1;
          display: inline-block;
          animation: fruitFloat 2s ease-in-out infinite alternate;
        }

        @keyframes fruitFloat {
          0% { transform: translateY(0); }
          100% { transform: translateY(-4px); }
        }

        .fruit-label {
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.95rem;
          color: #232946;
        }

        .math-operator-sign {
          font-family: var(--font-bubble);
          font-size: 3rem;
          font-weight: 800;
          color: #FF5A5F;
        }

        .math-feedback-text {
          text-align: center;
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 1.15rem;
          color: #2B8A3E;
          margin-bottom: 14px;
        }

        .options-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-bottom: 20px;
        }

        @media (max-width: 480px) {
          .options-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        .answer-choice-btn {
          font-size: 1.8rem;
          padding: 16px 0;
        }

        .math-footer {
          display: flex;
          justify-content: space-between;
          padding: 10px 16px;
          background: #EBF3FF;
          border-radius: var(--radius-md);
          font-family: var(--font-bubble);
          font-size: 0.95rem;
        }
      `}</style>
    </div>
  )
}
