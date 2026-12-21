import React, { useState, useEffect } from 'react'
import { sounds } from '../../../utils/soundEffects'
import confetti from 'canvas-confetti'
import { Zap, Timer, Flame, RotateCcw } from 'lucide-react'

function generateMathProblem() {
  const types = ['add', 'sub', 'mult']
  const type = types[Math.floor(Math.random() * types.length)]
  let a, b, ans, op

  if (type === 'add') {
    a = Math.floor(Math.random() * 25) + 10
    b = Math.floor(Math.random() * 25) + 5
    ans = a + b
    op = '+'
  } else if (type === 'sub') {
    a = Math.floor(Math.random() * 30) + 20
    b = Math.floor(Math.random() * 15) + 5
    ans = a - b
    op = '-'
  } else {
    a = Math.floor(Math.random() * 10) + 3
    b = Math.floor(Math.random() * 9) + 2
    ans = a * b
    op = '×'
  }

  // generate 3 wrong answers
  const options = new Set([ans])
  while (options.size < 4) {
    const offset = (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 6) + 1)
    const fake = ans + offset
    if (fake > 0) options.add(fake)
  }

  return {
    question: `${a} ${op} ${b}`,
    answer: ans,
    options: [...options].sort(() => Math.random() - 0.5)
  }
}

export default function SpeedMathBlitz({ onEarnStar }) {
  const [problem, setProblem] = useState(generateMathProblem)
  const [score, setScore] = useState(0)
  const [combo, setCombo] = useState(1)
  const [timeLeft, setTimeLeft] = useState(20)
  const [isActive, setIsActive] = useState(false)
  const [gameOver, setGameOver] = useState(false)

  useEffect(() => {
    let timer = null
    if (isActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((t) => t - 1)
      }, 1000)
    } else if (isActive && timeLeft === 0) {
      setIsActive(false)
      setGameOver(true)
      sounds.playCheer()
      sounds.speakText(`Time's up! You scored ${score} points! Stellar job!`)
    }
    return () => clearInterval(timer)
  }, [isActive, timeLeft, score])

  const startGame = () => {
    sounds.playClick()
    setProblem(generateMathProblem())
    setScore(0)
    setCombo(1)
    setTimeLeft(20)
    setIsActive(true)
    setGameOver(false)
  }

  const handleSelectOption = (opt) => {
    if (!isActive) return
    sounds.playClick()

    if (opt === problem.answer) {
      // Correct
      sounds.playStarChime()
      const earned = combo * 2
      setScore((s) => s + earned)
      setCombo((c) => Math.min(5, c + 1))
      setTimeLeft((t) => Math.min(25, t + 2)) // bonus time!
      if (onEarnStar) onEarnStar(1)
      setProblem(generateMathProblem())

      if (combo >= 3) {
        try {
          confetti({ particleCount: 25, spread: 45, origin: { y: 0.7 } })
        } catch (e) {}
      }
    } else {
      sounds.playBoing()
      setCombo(1)
      setTimeLeft((t) => Math.max(1, t - 2))
    }
  }

  return (
    <div className="blitz-container">
      {!isActive && !gameOver && (
        <div className="blitz-start-card">
          <div className="blitz-icon-wrap">⚡</div>
          <h3 className="blitz-start-title">Speed Math Blitz!</h3>
          <p className="blitz-start-desc">
            Solve as many math questions as you can before the clock hits zero! Fast answers boost your combo multiplier and give bonus seconds!
          </p>
          <button type="button" onClick={startGame} className="btn-bubble btn-bubble-yellow btn-blitz-go">
            <span>START BLITZ RUN! ⏱️</span>
          </button>
        </div>
      )}

      {gameOver && (
        <div className="blitz-gameover-card">
          <span className="trophy-emoji">🏆</span>
          <h3 className="gameover-title">Blitz Run Complete!</h3>
          <p className="gameover-score">Final Score: <strong>{score}</strong> Points</p>
          <p className="gameover-stars">Earned Stars: +{Math.max(3, Math.floor(score / 4))} ⭐</p>
          <button type="button" onClick={startGame} className="btn-bubble btn-bubble-green btn-blitz-go">
            <RotateCcw size={20} /> Play Again!
          </button>
        </div>
      )}

      {isActive && (
        <div className="blitz-active-arena">
          <div className="blitz-hud-bar">
            <div className="hud-pill timer-pill">
              <Timer size={18} /> {timeLeft}s
            </div>
            <div className="hud-pill combo-pill">
              <Flame size={18} /> {combo}x Combo!
            </div>
            <div className="hud-pill score-pill">
              <Zap size={18} /> Score: {score}
            </div>
          </div>

          <div className="timer-progress-track">
            <div
              className="timer-progress-fill"
              style={{
                width: `${(timeLeft / 25) * 100}%`,
                backgroundColor: timeLeft < 6 ? '#FF5A5F' : '#06D6A0'
              }}
            ></div>
          </div>

          <div className="blitz-question-board">
            <h2 className="blitz-problem-text">{problem.question} = ?</h2>
          </div>

          <div className="blitz-options-grid">
            {problem.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelectOption(opt)}
                className="btn-bubble btn-bubble-blue blitz-opt-btn"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      <style>{`
        .blitz-container {
          padding: 6px;
        }

        .blitz-start-card, .blitz-gameover-card {
          text-align: center;
          background: #FFFFFF;
          border: 3px solid #232946;
          border-radius: var(--radius-lg);
          padding: 36px 24px;
          box-shadow: 0 6px 0 #232946;
        }

        .blitz-icon-wrap, .trophy-emoji {
          font-size: 4rem;
          margin-bottom: 12px;
          display: inline-block;
          animation: mascotBob 2s ease-in-out infinite;
        }

        .blitz-start-title, .gameover-title {
          font-size: 2rem;
          font-weight: 800;
          color: #232946;
          margin-bottom: 8px;
        }

        .blitz-start-desc {
          font-size: 1.1rem;
          color: var(--text-medium);
          max-width: 480px;
          margin: 0 auto 24px auto;
          font-weight: 600;
        }

        .gameover-score {
          font-family: var(--font-bubble);
          font-size: 1.6rem;
          color: #3A86FF;
          margin-bottom: 6px;
        }

        .gameover-stars {
          font-family: var(--font-bubble);
          font-size: 1.3rem;
          color: #E67700;
          margin-bottom: 24px;
        }

        .btn-blitz-go {
          padding: 16px 36px;
          font-size: 1.25rem;
        }

        .blitz-hud-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
          gap: 8px;
        }

        .hud-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 16px;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 1rem;
          box-shadow: 0 3px 0 #232946;
        }
        .timer-pill { background: #FFE3E3; color: #C92A2A; }
        .combo-pill { background: #FFF3BF; color: #E67700; }
        .score-pill { background: #C3FAE8; color: #087F5B; }

        .timer-progress-track {
          width: 100%;
          height: 14px;
          background: #E2E8F0;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          overflow: hidden;
          margin-bottom: 24px;
        }

        .timer-progress-fill {
          height: 100%;
          transition: width 0.3s ease, background-color 0.3s;
        }

        .blitz-question-board {
          background: #F8FAFC;
          border: 3px solid #232946;
          border-radius: var(--radius-lg);
          padding: 30px;
          text-align: center;
          margin-bottom: 24px;
          box-shadow: 0 5px 0 #232946;
        }

        .blitz-problem-text {
          font-size: 3.5rem;
          font-weight: 800;
          color: #232946;
          line-height: 1;
        }

        .blitz-options-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .blitz-opt-btn {
          font-size: 2.2rem;
          padding: 20px 0;
        }
      `}</style>
    </div>
  )
}
