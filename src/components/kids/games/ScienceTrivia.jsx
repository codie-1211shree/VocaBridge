import React, { useState } from 'react'
import { sounds } from '../../../utils/soundEffects'
import confetti from 'canvas-confetti'
import { Volume2, Sparkles, HelpCircle, Check, Award } from 'lucide-react'

const TRIVIA_DATA = [
  {
    topic: 'Space Wonders 🚀',
    question: 'Which planet is known as the "Red Planet" because of its iron-rich dust?',
    options: ['Mars', 'Jupiter', 'Venus', 'Saturn'],
    answer: 'Mars',
    fact: 'Mars looks red because its surface is covered in rusty iron oxide dust, just like a rusty bicycle!'
  },
  {
    topic: 'Animal Champions 🐾',
    question: 'What is the largest living animal to ever exist on planet Earth?',
    options: ['Blue Whale', 'T-Rex Dinosaur', 'African Elephant', 'Giant Squid'],
    answer: 'Blue Whale',
    fact: 'A Blue Whale can grow up to 100 feet long! Its tongue alone weighs as much as an entire elephant!'
  },
  {
    topic: 'Earth & Volcanoes 🌋',
    question: 'What is liquid hot melted rock called while it is still trapped UNDER the Earth’s surface?',
    options: ['Magma', 'Lava', 'Basalt', 'Crust'],
    answer: 'Magma',
    fact: 'When melted rock is underground, scientists call it magma. Once it shoots out of an erupting volcano, it becomes lava!'
  },
  {
    topic: 'Human Body & Brain 🧠',
    question: 'About what percentage of the human body is made up of water?',
    options: ['Around 60%', 'Only 15%', 'Around 95%', 'Around 30%'],
    answer: 'Around 60%',
    fact: 'Your brain and heart are actually around 73% water! Staying hydrated helps you think super fast!'
  }
]

export default function ScienceTrivia({ onEarnStar }) {
  const [qIdx, setQIdx] = useState(0)
  const [selectedOpt, setSelectedOpt] = useState(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)

  const item = TRIVIA_DATA[qIdx]

  const askVoice = () => {
    sounds.speakText(`${item.question}`)
  }

  const handleSelect = (opt) => {
    if (isAnswered) return
    setSelectedOpt(opt)
    setIsAnswered(true)

    if (opt === item.answer) {
      sounds.playStarChime()
      sounds.speakText(`Correct! ${item.fact}`)
      setScore((s) => s + 1)
      if (onEarnStar) onEarnStar(3)

      try {
        confetti({ particleCount: 40, spread: 60, origin: { y: 0.6 } })
      } catch (e) {}
    } else {
      sounds.playBoing()
      sounds.speakText(`Good try! The right answer is ${item.answer}. ${item.fact}`)
    }
  }

  const handleNext = () => {
    sounds.playClick()
    setSelectedOpt(null)
    setIsAnswered(false)
    setQIdx((prev) => (prev + 1) % TRIVIA_DATA.length)
  }

  return (
    <div className="trivia-container">
      <div className="trivia-card-box">
        <div className="trivia-header-row">
          <span className="topic-pill">{item.topic}</span>
          <div className="trivia-action-btns">
            <button type="button" onClick={askVoice} className="btn-trivia-voice">
              <Volume2 size={16} /> Read Aloud
            </button>
          </div>
        </div>

        <h3 className="trivia-question-text">{item.question}</h3>

        <div className="trivia-options-grid">
          {item.options.map((opt) => {
            const isSelected = selectedOpt === opt
            const isCorrect = opt === item.answer
            let btnClass = 'trivia-btn-default'

            if (isAnswered) {
              if (isCorrect) btnClass = 'trivia-btn-correct'
              else if (isSelected) btnClass = 'trivia-btn-wrong'
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelect(opt)}
                className={`trivia-option-btn ${btnClass}`}
              >
                <span>{opt}</span>
                {isAnswered && isCorrect && <Check size={20} strokeWidth={3} />}
              </button>
            )
          })}
        </div>

        {isAnswered && (
          <div className="fun-fact-box">
            <div className="fun-fact-header">
              <Sparkles size={18} color="#FCC419" />
              <strong>Did You Know? Fun Science Fact:</strong>
            </div>
            <p className="fun-fact-body">{item.fact}</p>
            <div className="next-trivia-row">
              <button type="button" onClick={handleNext} className="btn-bubble btn-bubble-yellow btn-next-trivia">
                <span>Next Science Mystery! ➡️</span>
              </button>
            </div>
          </div>
        )}

        <div className="trivia-footer">
          <span>Score: <strong>{score}</strong> / {TRIVIA_DATA.length} correct</span>
          <span>Question <strong>{qIdx + 1}</strong> of {TRIVIA_DATA.length}</span>
        </div>
      </div>

      <style>{`
        .trivia-container {
          padding: 6px;
        }

        .trivia-card-box {
          background: #FFFFFF;
          border: 3px solid #232946;
          border-radius: var(--radius-lg);
          padding: 24px;
          box-shadow: 0 6px 0 #232946;
        }

        .trivia-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          flex-wrap: wrap;
          gap: 10px;
        }

        .topic-pill {
          background: #E8F4FD;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 6px 14px;
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.9rem;
          color: #1971C2;
        }

        .btn-trivia-voice {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #FFF;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 6px 14px;
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.88rem;
          cursor: pointer;
        }

        .trivia-question-text {
          font-family: var(--font-bubble);
          font-size: 1.45rem;
          font-weight: 700;
          color: #232946;
          line-height: 1.4;
          margin-bottom: 22px;
        }

        .trivia-options-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 14px;
          margin-bottom: 20px;
        }

        @media (max-width: 540px) {
          .trivia-options-grid {
            grid-template-columns: 1fr;
          }
        }

        .trivia-option-btn {
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 16px 20px;
          font-family: var(--font-bubble);
          font-size: 1.15rem;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: transform 0.15s, box-shadow 0.15s;
          box-shadow: 0 4px 0 #232946;
        }
        .trivia-option-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 0 #232946;
        }

        .trivia-btn-default {
          background: #FFFFFF;
          color: #232946;
        }

        .trivia-btn-correct {
          background: #D3F9D8 !important;
          border-color: #2B8A3E !important;
          color: #2B8A3E !important;
        }

        .trivia-btn-wrong {
          background: #FFE3E3 !important;
          border-color: #C92A2A !important;
          color: #C92A2A !important;
        }

        .fun-fact-box {
          background: #FFF9DB;
          border: 3px solid #FCC419;
          border-radius: var(--radius-md);
          padding: 18px;
          margin-bottom: 20px;
          animation: popUp 0.25s ease;
        }

        .fun-fact-header {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-bubble);
          font-weight: 700;
          color: #E67700;
          margin-bottom: 6px;
        }

        .fun-fact-body {
          font-size: 1rem;
          font-weight: 600;
          color: #232946;
          line-height: 1.5;
          margin-bottom: 14px;
        }

        .next-trivia-row {
          text-align: right;
        }

        .btn-next-trivia {
          padding: 10px 22px;
          font-size: 1rem;
        }

        .trivia-footer {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-bubble);
          font-size: 0.95rem;
          color: var(--text-medium);
          padding-top: 14px;
          border-top: 2px solid #E2E8F0;
        }
      `}</style>
    </div>
  )
}
