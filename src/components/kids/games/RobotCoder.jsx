import React, { useState } from 'react'
import { sounds } from '../../../utils/soundEffects'
import confetti from 'canvas-confetti'
import { Play, RotateCcw, Trash2, ArrowUp, ArrowRight, CornerDownRight, Gem } from 'lucide-react'

const GRID_SIZE = 4
const START_POS = { x: 0, y: 0, dir: 1 } // dir: 0: up, 1: right, 2: down, 3: left
const GEM_POS = { x: 3, y: 2 }
const OBSTACLES = [{ x: 1, y: 1 }, { x: 2, y: 0 }]

const COMMANDS = [
  { id: 'FORWARD', label: 'Step Forward', icon: '⬆️', desc: 'Move 1 square forward' },
  { id: 'TURN_RIGHT', label: 'Turn Right', icon: '↪️', desc: 'Turn 90° right' },
  { id: 'TURN_LEFT', label: 'Turn Left', icon: '↩️', desc: 'Turn 90° left' },
  { id: 'COLLECT', label: 'Grab Crystal', icon: '💎', desc: 'Pick up energy gem' }
]

export default function RobotCoder({ onEarnStar }) {
  const [commandsQueue, setCommandsQueue] = useState([])
  const [botPos, setBotPos] = useState(START_POS)
  const [isRunning, setIsRunning] = useState(false)
  const [activeStep, setActiveStep] = useState(-1)
  const [gemCollected, setGemCollected] = useState(false)
  const [message, setMessage] = useState('Add code blocks to help Cosmo navigate to the Energy Gem!')

  const addCommand = (cmd) => {
    if (isRunning) return
    if (commandsQueue.length >= 8) {
      sounds.playBoing()
      return
    }
    sounds.playPop()
    setCommandsQueue([...commandsQueue, cmd])
  }

  const clearQueue = () => {
    sounds.playClick()
    setCommandsQueue([])
    resetBot()
    setMessage('Add code blocks to help Cosmo navigate to the Energy Gem!')
  }

  const resetBot = () => {
    setBotPos(START_POS)
    setGemCollected(false)
    setActiveStep(-1)
    setIsRunning(false)
  }

  const runCode = async () => {
    if (isRunning || commandsQueue.length === 0) return
    setIsRunning(true)
    setMessage('Executing your code program...')
    sounds.playClick()

    let current = { ...START_POS }
    setBotPos(current)
    setGemCollected(false)

    for (let i = 0; i < commandsQueue.length; i++) {
      setActiveStep(i)
      const cmd = commandsQueue[i]
      sounds.playPop()

      if (cmd.id === 'TURN_RIGHT') {
        current.dir = (current.dir + 1) % 4
      } else if (cmd.id === 'TURN_LEFT') {
        current.dir = (current.dir + 3) % 4
      } else if (cmd.id === 'FORWARD') {
        let nx = current.x
        let ny = current.y
        if (current.dir === 0) ny -= 1
        if (current.dir === 1) nx += 1
        if (current.dir === 2) ny += 1
        if (current.dir === 3) nx -= 1

        // Check walls
        if (nx < 0 || nx >= GRID_SIZE || ny < 0 || ny >= GRID_SIZE) {
          sounds.playBoing()
          setMessage('Ouch! Cosmo bumped into the edge wall! Modify your code!')
          setIsRunning(false)
          return
        }
        // Check obstacle
        if (OBSTACLES.some((obs) => obs.x === nx && obs.y === ny)) {
          sounds.playBoing()
          setMessage('Cosmo hit a space rock asteroid! Try moving around it!')
          setIsRunning(false)
          return
        }

        current.x = nx
        current.y = ny
      } else if (cmd.id === 'COLLECT') {
        if (current.x === GEM_POS.x && current.y === GEM_POS.y) {
          setGemCollected(true)
          sounds.playStarChime()
        }
      }

      setBotPos({ ...current })
      await new Promise((r) => setTimeout(r, 650))
    }

    setIsRunning(false)
    if (current.x === GEM_POS.x && current.y === GEM_POS.y && commandsQueue.some((c) => c.id === 'COLLECT')) {
      sounds.playCheer()
      sounds.speakText('Mission Accomplished! You coded Cosmo successfully to grab the power crystal!')
      setMessage('🎉 Mission Accomplished! Master Coder level passed!')
      if (onEarnStar) onEarnStar(5)
      try {
        confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } })
      } catch (e) {}
    } else if (current.x === GEM_POS.x && current.y === GEM_POS.y) {
      sounds.playBoing()
      setMessage("You reached the Gem, but forgot the 'Grab Crystal' block! Add it to finish!")
    } else {
      sounds.playBoing()
      setMessage('Cosmo did not reach the Gem yet. Check your direction and steps!')
    }
  }

  const getDirSymbol = (dir) => {
    switch (dir) {
      case 0: return '⬆️'
      case 1: return '➡️'
      case 2: return '⬇️'
      case 3: return '⬅️'
      default: return '🤖'
    }
  }

  return (
    <div className="coder-container">
      <div className="coder-header">
        <div>
          <span className="coder-tag">🤖 Code-The-Bot Lab</span>
          <h3 className="coder-title">Program Cosmo to collect the Power Gem!</h3>
        </div>
        <p className="coder-message-bar">{message}</p>
      </div>

      <div className="coder-workspace-row">
        {/* Grid Canvas */}
        <div className="bot-grid-board">
          {Array.from({ length: GRID_SIZE }).map((_, r) => (
            <div key={r} className="bot-grid-row">
              {Array.from({ length: GRID_SIZE }).map((_, c) => {
                const isBot = botPos.x === c && botPos.y === r
                const isGem = GEM_POS.x === c && GEM_POS.y === r && !gemCollected
                const isObs = OBSTACLES.some((o) => o.x === c && o.y === r)

                return (
                  <div key={c} className="bot-grid-cell">
                    {isBot && (
                      <div className="bot-avatar-cell">
                        <span className="bot-icon-char">🤖</span>
                        <span className="bot-dir-indicator">{getDirSymbol(botPos.dir)}</span>
                      </div>
                    )}
                    {isGem && !isBot && (
                      <span className="gem-icon star-glow">💎</span>
                    )}
                    {isObs && !isBot && (
                      <span className="obs-icon">🪨</span>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Code Builder Panel */}
        <div className="coder-panel">
          <div className="command-palette">
            <span className="palette-label">Action Blocks (Tap to add):</span>
            <div className="palette-btns-grid">
              {COMMANDS.map((cmd) => (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => addCommand(cmd)}
                  disabled={isRunning}
                  className="cmd-block-btn"
                >
                  <span className="cmd-icon">{cmd.icon}</span>
                  <span className="cmd-text">{cmd.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="command-sequence-area">
            <div className="sequence-header">
              <span className="seq-title">Your Code Sequence ({commandsQueue.length}/8):</span>
              <button type="button" onClick={clearQueue} disabled={isRunning} className="btn-clear-seq">
                <Trash2 size={14} /> Clear
              </button>
            </div>

            <div className="sequence-slots">
              {commandsQueue.length === 0 ? (
                <p className="empty-seq-hint">Tap action blocks above to build your program!</p>
              ) : (
                commandsQueue.map((cmd, i) => (
                  <div
                    key={i}
                    className={`seq-slot-item ${activeStep === i ? 'seq-active-exec' : ''}`}
                  >
                    <span>{i + 1}. {cmd.icon}</span>
                    <span className="seq-slot-name">{cmd.label}</span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Action trigger button */}
          <div className="coder-action-row">
            <button
              type="button"
              onClick={runCode}
              disabled={isRunning || commandsQueue.length === 0}
              className="btn-bubble btn-bubble-green btn-run-code"
            >
              <Play size={20} fill="#FFF" />
              <span>{isRunning ? 'Running Code...' : 'RUN PROGRAM! ▶️'}</span>
            </button>
            <button type="button" onClick={resetBot} disabled={isRunning} className="btn-bubble btn-bubble-white">
              <RotateCcw size={18} /> Reset Bot
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .coder-container {
          padding: 6px;
        }

        .coder-header {
          margin-bottom: 16px;
        }

        .coder-tag {
          font-family: var(--font-bubble);
          font-weight: 700;
          color: #087F5B;
          font-size: 0.85rem;
          text-transform: uppercase;
        }

        .coder-title {
          font-size: 1.4rem;
          font-weight: 800;
          color: #232946;
          margin-bottom: 6px;
        }

        .coder-message-bar {
          background: #E6FCF5;
          border: 2px solid #20C997;
          border-radius: var(--radius-sm);
          padding: 8px 14px;
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.95rem;
          color: #087F5B;
        }

        .coder-workspace-row {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 20px;
        }

        @media (max-width: 720px) {
          .coder-workspace-row {
            grid-template-columns: 1fr;
          }
        }

        .bot-grid-board {
          background: #232946;
          border: 4px solid #232946;
          border-radius: var(--radius-lg);
          padding: 12px;
          box-shadow: 0 6px 0 #181C30;
          display: flex;
          flex-direction: column;
          gap: 8px;
          height: fit-content;
        }

        .bot-grid-row {
          display: flex;
          gap: 8px;
        }

        .bot-grid-cell {
          width: 66px;
          height: 66px;
          background: #2E365C;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .bot-avatar-cell {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
        }

        .bot-icon-char {
          font-size: 2.2rem;
          line-height: 1;
        }

        .bot-dir-indicator {
          font-size: 0.9rem;
          position: absolute;
          top: -4px;
          right: -8px;
        }

        .gem-icon {
          font-size: 2.2rem;
          line-height: 1;
        }

        .obs-icon {
          font-size: 2.2rem;
          line-height: 1;
        }

        .coder-panel {
          background: #FFFFFF;
          border: 3px solid #232946;
          border-radius: var(--radius-lg);
          padding: 18px;
          box-shadow: 0 6px 0 #232946;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .palette-label {
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.9rem;
          color: var(--text-dark);
          margin-bottom: 8px;
          display: block;
        }

        .palette-btns-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }

        .cmd-block-btn {
          background: #F8FAFC;
          border: 2px solid #232946;
          border-radius: var(--radius-sm);
          padding: 8px 12px;
          display: flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.9rem;
          box-shadow: 0 3px 0 #232946;
          transition: transform 0.1s;
        }
        .cmd-block-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          background: #FFF3BF;
        }

        .command-sequence-area {
          background: #F8FAFC;
          border: 2px dashed #CBD5E1;
          border-radius: var(--radius-md);
          padding: 12px;
          min-height: 120px;
        }

        .sequence-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .seq-title {
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--text-medium);
        }

        .btn-clear-seq {
          background: none;
          border: none;
          font-family: var(--font-bubble);
          font-size: 0.8rem;
          font-weight: 700;
          color: #C92A2A;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .sequence-slots {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .empty-seq-hint {
          font-size: 0.85rem;
          color: var(--text-light);
          font-weight: 600;
          margin: auto;
          padding: 20px 0;
          text-align: center;
          width: 100%;
        }

        .seq-slot-item {
          background: #FFFFFF;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 4px 10px;
          font-family: var(--font-bubble);
          font-size: 0.85rem;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }

        .seq-active-exec {
          background: #FFC000 !important;
          transform: scale(1.08);
          box-shadow: 0 0 8px #FFC000;
        }

        .coder-action-row {
          display: flex;
          gap: 12px;
        }

        .btn-run-code {
          flex: 1;
        }
      `}</style>
    </div>
  )
}
