import React, { useRef, useState, useEffect } from 'react'
import { sounds } from '../../../utils/soundEffects'
import confetti from 'canvas-confetti'
import { Download, Trash2, Sparkles, Undo } from 'lucide-react'

const PALETTE = ['#FF5A5F', '#FB5607', '#FFC000', '#06D6A0', '#3A86FF', '#8338EC', '#FF006E', '#232946']
const STAMPS = ['⭐', '🚀', '💖', '🦄', '🌈', '🐱', '🍕', '🎉']

export default function DoodleStudio({ onEarnStar }) {
  const canvasRef = useRef(null)
  const [color, setColor] = useState('#FF5A5F')
  const [lineWidth, setLineWidth] = useState(8)
  const [selectedStamp, setSelectedStamp] = useState(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [drawnSomething, setDrawnSomething] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    // Set white background initially
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  const startDrawing = (e) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = (e.clientX || e.touches[0].clientX) - rect.left
    const y = (e.clientY || e.touches[0].clientY) - rect.top

    if (selectedStamp) {
      // Place stamp
      const ctx = canvas.getContext('2d')
      ctx.font = '48px sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(selectedStamp, x, y)
      sounds.playPop()
      setDrawnSomething(true)
      return
    }

    const ctx = canvas.getContext('2d')
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.strokeStyle = color
    ctx.lineWidth = lineWidth
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    setIsDrawing(true)
  }

  const draw = (e) => {
    if (!isDrawing || selectedStamp) return
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = (e.clientX || (e.touches && e.touches[0].clientX)) - rect.left
    const y = (e.clientY || (e.touches && e.touches[0].clientY)) - rect.top

    const ctx = canvas.getContext('2d')
    ctx.lineTo(x, y)
    ctx.stroke()
    setDrawnSomething(true)
  }

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false)
    }
  }

  const clearCanvas = () => {
    sounds.playClick()
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    setDrawnSomething(false)
  }

  const downloadArt = () => {
    sounds.playCheer()
    sounds.speakText('Awesome masterpiece! Saving your artwork!')
    if (onEarnStar) onEarnStar(3)
    try {
      confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } })
    } catch (e) {}

    const canvas = canvasRef.current
    if (!canvas) return
    const image = canvas.toDataURL('image/png')
    const link = document.createElement('a')
    link.href = image
    link.download = 'my-wonderkids-artwork.png'
    link.click()
  }

  return (
    <div className="doodle-container">
      <div className="doodle-header">
        <div>
          <span className="doodle-tag">🎨 Magic Doodle Studio</span>
          <h3 className="doodle-title">Create your Cartoon Masterpiece!</h3>
        </div>
        <div className="doodle-actions">
          <button type="button" onClick={clearCanvas} className="btn-doodle-tool">
            <Trash2 size={16} /> Clear
          </button>
          <button type="button" onClick={downloadArt} className="btn-bubble btn-bubble-yellow btn-save-art">
            <Download size={18} /> Save Artwork!
          </button>
        </div>
      </div>

      <div className="doodle-canvas-wrap">
        <canvas
          ref={canvasRef}
          width={640}
          height={380}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="doodle-canvas"
        />
      </div>

      {/* Palette & Controls */}
      <div className="doodle-controls-row">
        {/* Colors */}
        <div className="control-section">
          <span className="control-label">Rainbow Colors:</span>
          <div className="colors-grid">
            {PALETTE.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setColor(c)
                  setSelectedStamp(null)
                  sounds.playClick()
                }}
                className={`color-swatch ${color === c && !selectedStamp ? 'swatch-active' : ''}`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        {/* Brush Size */}
        <div className="control-section">
          <span className="control-label">Brush Size:</span>
          <div className="size-btns">
            {[4, 8, 16, 24].map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => {
                  setLineWidth(size)
                  setSelectedStamp(null)
                  sounds.playClick()
                }}
                className={`size-btn ${lineWidth === size && !selectedStamp ? 'size-active' : ''}`}
              >
                <span className="size-dot" style={{ width: size, height: size }}></span>
              </button>
            ))}
          </div>
        </div>

        {/* Fun Stamps */}
        <div className="control-section">
          <span className="control-label">Fun Stamps (Tap & Stamp):</span>
          <div className="stamps-grid">
            {STAMPS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => {
                  setSelectedStamp(st)
                  sounds.playPop()
                }}
                className={`stamp-btn ${selectedStamp === st ? 'stamp-active' : ''}`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .doodle-container {
          padding: 6px;
        }

        .doodle-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .doodle-tag {
          font-family: var(--font-bubble);
          font-weight: 700;
          color: #CC5DE8;
          font-size: 0.85rem;
          text-transform: uppercase;
        }

        .doodle-title {
          font-size: 1.4rem;
          font-weight: 800;
          color: #232946;
        }

        .doodle-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .btn-doodle-tool {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #FFF;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 8px 16px;
          font-family: var(--font-bubble);
          font-weight: 700;
          cursor: pointer;
        }

        .btn-save-art {
          padding: 10px 20px;
          font-size: 0.95rem;
        }

        .doodle-canvas-wrap {
          border: 4px solid #232946;
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: 0 6px 0 #232946;
          background: #FFFFFF;
          margin-bottom: 16px;
          display: flex;
          justify-content: center;
        }

        .doodle-canvas {
          cursor: crosshair;
          touch-action: none;
          max-width: 100%;
          height: auto;
          display: block;
        }

        .doodle-controls-row {
          background: #F8FAFC;
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 16px;
          display: grid;
          grid-template-columns: auto auto 1fr;
          gap: 20px;
          align-items: center;
        }

        @media (max-width: 700px) {
          .doodle-controls-row {
            grid-template-columns: 1fr;
          }
        }

        .control-section {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .control-label {
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.85rem;
          color: var(--text-dark);
        }

        .colors-grid {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .color-swatch {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 2px solid #232946;
          cursor: pointer;
          transition: transform 0.1s;
        }
        .color-swatch:hover {
          transform: scale(1.15);
        }
        .swatch-active {
          transform: scale(1.2);
          box-shadow: 0 0 0 3px #FCC419;
        }

        .size-btns {
          display: flex;
          gap: 6px;
        }

        .size-btn {
          width: 34px;
          height: 34px;
          border: 2px solid #232946;
          border-radius: 8px;
          background: #FFF;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .size-active {
          background: #FFF3BF;
          border-color: #E67700;
        }

        .size-dot {
          background: #232946;
          border-radius: 50%;
        }

        .stamps-grid {
          display: flex;
          gap: 6px;
          flex-wrap: wrap;
        }

        .stamp-btn {
          width: 36px;
          height: 36px;
          font-size: 1.3rem;
          background: #FFF;
          border: 2px solid #232946;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.1s;
        }
        .stamp-btn:hover {
          transform: scale(1.15);
        }
        .stamp-active {
          background: #FFD8A8;
          border-color: #E8590C;
          transform: scale(1.15);
        }
      `}</style>
    </div>
  )
}
