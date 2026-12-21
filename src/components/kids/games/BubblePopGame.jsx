import React, { useState, useEffect } from 'react'
import { sounds } from '../../../utils/soundEffects'
import confetti from 'canvas-confetti'
import { Sparkles, RotateCcw, Volume2 } from 'lucide-react'

const BUBBLE_COLORS = ['#FF6B6B', '#4DABF7', '#20C997', '#FCC419', '#CC5DE8']

export default function BubblePopGame({ onEarnStar }) {
  const [targetNumber, setTargetNumber] = useState(1)
  const [poppedNumbers, setPoppedNumbers] = useState([])
  const [celebrating, setCelebrating] = useState(false)
  const [score, setScore] = useState(0)

  const bubbles = [
    { num: 1, left: '15%', top: '25%', size: 90, color: BUBBLE_COLORS[0] },
    { num: 2, left: '72%', top: '18%', size: 85, color: BUBBLE_COLORS[1] },
    { num: 3, left: '38%', top: '55%', size: 95, color: BUBBLE_COLORS[2] },
    { num: 4, left: '80%', top: '65%', size: 90, color: BUBBLE_COLORS[3] },
    { num: 5, left: '18%', top: '70%', size: 88, color: BUBBLE_COLORS[4] }
  ]

  const askTarget = () => {
    sounds.speakText(`Pop bubble number ${targetNumber}!`)
  }

  const handlePop = (num) => {
    if (poppedNumbers.includes(num)) return

    if (num === targetNumber) {
      sounds.playPop()
      sounds.speakText(`${num}!`)
      const updated = [...poppedNumbers, num]
      setPoppedNumbers(updated)

      if (num === 5) {
        // Completed all bubbles!
        setCelebrating(true)
        sounds.playCheer()
        sounds.speakText("Woohoo! You popped all bubbles 1 to 5! You are amazing!")
        setScore((s) => s + 5)
        if (onEarnStar) onEarnStar(5)

        try {
          confetti({
            particleCount: 70,
            spread: 80,
            origin: { y: 0.6 }
          })
        } catch (e) {}
      } else {
        setTargetNumber(num + 1)
      }
    } else {
      // Wrong bubble tapped
      sounds.playBoing()
      sounds.speakText(`Look for number ${targetNumber}!`)
    }
  }

  const resetGame = () => {
    sounds.playClick()
    setPoppedNumbers([])
    setTargetNumber(1)
    setCelebrating(false)
  }

  return (
    <div className="bubble-game-container">
      <div className="bubble-header-bar">
        <div>
          <span className="bubble-badge">🫧 Bubble Numbers 1 to 5</span>
          <h3 className="bubble-instruction">
            {celebrating ? (
              <span style={{ color: '#2B8A3E' }}>🎉 All Bubbles Popped! Superstar!</span>
            ) : (
              <span>Pop bubble number <span className="target-num-highlight">{targetNumber}</span>!</span>
            )}
          </h3>
        </div>
        <div className="bubble-header-actions">
          <button type="button" onClick={askTarget} className="bubble-voice-btn">
            <Volume2 size={18} /> Read
          </button>
          <button type="button" onClick={resetGame} className="bubble-voice-btn">
            <RotateCcw size={18} /> Restart
          </button>
        </div>
      </div>

      <div className="bubble-pond">
        {bubbles.map((b) => {
          const isPopped = poppedNumbers.includes(b.num)
          const isNext = b.num === targetNumber
          return (
            <div
              key={b.num}
              onClick={() => handlePop(b.num)}
              className={`bubble-item ${isPopped ? 'bubble-popped' : ''} ${isNext ? 'bubble-pulse' : ''}`}
              style={{
                left: b.left,
                top: b.top,
                width: `${b.size}px`,
                height: `${b.size}px`,
                backgroundColor: `${b.color}35`,
                borderColor: b.color,
                boxShadow: `0 8px 24px ${b.color}40, inset 0 -6px 12px ${b.color}60`
              }}
            >
              <div className="bubble-shine"></div>
              <span className="bubble-digit" style={{ color: b.color }}>
                {isPopped ? '✨' : b.num}
              </span>
            </div>
          )
        })}
      </div>

      <div className="bubble-footer">
        <div className="bubble-progress-pills">
          {[1, 2, 3, 4, 5].map((n) => {
            const done = poppedNumbers.includes(n)
            return (
              <span
                key={n}
                className="step-pill"
                style={{
                  background: done ? '#06D6A0' : '#E2E8F0',
                  color: done ? '#FFF' : '#475569'
                }}
              >
                {done ? `✓ ${n}` : n}
              </span>
            )
          })}
        </div>
        <span className="star-tally">Total Earned: <strong>{score} ⭐</strong></span>
      </div>

      <style>{`
        .bubble-game-container {
          padding: 6px;
        }

        .bubble-header-bar {
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 14px 18px;
          background: #E7F5FF;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          box-shadow: 0 4px 0 #232946;
          flex-wrap: wrap;
          gap: 12px;
        }

        .bubble-badge {
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.85rem;
          color: #1971C2;
          text-transform: uppercase;
        }

        .bubble-instruction {
          font-size: 1.4rem;
          font-weight: 800;
          color: #232946;
        }

        .target-num-highlight {
          color: #E64980;
          font-size: 1.8rem;
          display: inline-block;
          animation: bounceNum 0.8s infinite alternate;
        }

        @keyframes bounceNum {
          from { transform: translateY(0); }
          to { transform: translateY(-4px) scale(1.1); }
        }

        .bubble-header-actions {
          display: flex;
          gap: 8px;
        }

        .bubble-voice-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #FFF;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 8px 14px;
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.9rem;
          cursor: pointer;
          box-shadow: 0 3px 0 #232946;
        }

        .bubble-pond {
          position: relative;
          height: 380px;
          background: linear-gradient(180deg, #E8F4FD 0%, #D0EBFF 100%);
          border: 3px solid #232946;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: inset 0 6px 14px rgba(0,0,0,0.06);
          margin-bottom: 16px;
        }

        .bubble-item {
          position: absolute;
          border-radius: 50%;
          border: 3px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          user-select: none;
          animation: floatBubble 4s ease-in-out infinite alternate;
          transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275), opacity 0.2s;
        }

        .bubble-item:hover {
          transform: scale(1.12);
        }

        .bubble-pulse {
          animation: bubblePulse 1.2s infinite alternate, floatBubble 4s ease-in-out infinite alternate;
        }

        @keyframes bubblePulse {
          from { filter: drop-shadow(0 0 4px #FFC000); }
          to { filter: drop-shadow(0 0 16px #FFC000); transform: scale(1.08); }
        }

        @keyframes floatBubble {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(4deg); }
          100% { transform: translateY(5px) rotate(-4deg); }
        }

        .bubble-popped {
          pointer-events: none;
          opacity: 0.25;
          transform: scale(0.6) !important;
          filter: grayscale(80%);
        }

        .bubble-shine {
          position: absolute;
          top: 15%;
          left: 20%;
          width: 25%;
          height: 25%;
          background: rgba(255, 255, 255, 0.7);
          border-radius: 50%;
        }

        .bubble-digit {
          font-family: var(--font-bubble);
          font-size: 2.2rem;
          font-weight: 800;
        }

        .bubble-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 18px;
          background: #F8FAFC;
          border: 2px solid #E2E8F0;
          border-radius: var(--radius-md);
          font-family: var(--font-bubble);
        }

        .bubble-progress-pills {
          display: flex;
          gap: 6px;
        }

        .step-pill {
          padding: 4px 10px;
          border-radius: var(--radius-pill);
          font-size: 0.85rem;
          font-weight: 700;
          border: 1.5px solid #232946;
        }

        .star-tally {
          font-size: 1rem;
        }
      `}</style>
    </div>
  )
}
