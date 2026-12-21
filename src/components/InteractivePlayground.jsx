import React, { useState, useMemo } from 'react'
import confetti from 'canvas-confetti'
import {
  Sparkles,
  Volume2,
  Award,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Gamepad2,
  User,
  Briefcase,
  Layers,
  BookOpen
} from 'lucide-react'
import AnimatedCounter from './AnimatedCounter'
import { sounds } from '../utils/soundEffects'
import vocabDatabase from '../services/vocabDatabase'

export default function InteractivePlayground({ onOpenWordBank }) {
  const [activeCategory, setActiveCategory] = useState('normal') // 'kid' | 'normal' | 'professional'
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [masteredCount, setMasteredCount] = useState(0)

  // Grab the words for the active category (350 words each)
  const pool = useMemo(() => {
    return vocabDatabase.getWordsByCategory(activeCategory)
  }, [activeCategory])

  const activeCard = pool[currentIndex % pool.length] || pool[0]

  const handleCategoryChange = (cat) => {
    sounds.playClick()
    setActiveCategory(cat)
    setCurrentIndex(0)
    setIsFlipped(false)
    setSelectedAnswer(null)
  }

  const handleSpeech = (e) => {
    e.stopPropagation()
    sounds.playClick()
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(activeCard.word)
      utterance.rate = 0.9
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleAnswerClick = (index) => {
    setSelectedAnswer(index)
    const isCorrect = index === (activeCard.quiz?.answerIndex ?? 0)

    if (isCorrect) {
      sounds.playCheer()
      setScore((prev) => prev + 10)
      setMasteredCount((prev) => prev + 1)
      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        })
      } catch (e) {}
    } else {
      sounds.playBoing()
    }
  }

  const handleNextCard = () => {
    sounds.playClick()
    setIsFlipped(false)
    setSelectedAnswer(null)
    setCurrentIndex((prev) => (prev + 1) % pool.length)
  }

  const handlePrevCard = () => {
    sounds.playClick()
    setIsFlipped(false)
    setSelectedAnswer(null)
    setCurrentIndex((prev) => (prev - 1 + pool.length) % pool.length)
  }

  const quizOptions = activeCard.quiz?.options || [
    activeCard.definition,
    'A minor insignificant distraction',
    'An arbitrary temporary assumption'
  ]
  const correctOptionIndex = activeCard.quiz?.answerIndex ?? 0

  return (
    <section id="interactive-demo" className="playground-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <div className="badge badge-brand mb-3">
            <Sparkles size={14} />
            <span>Live Vocabulary Engine</span>
          </div>
          <h2 className="section-title">
            Try the <span className="text-gradient-primary">VocabBridge Practice Engine</span>
          </h2>
          <p className="section-subheading">
            Live interactive flashcards directly powered by our 1,050-word backend database. Test pronunciation, flip to inspect usage, and check your mastery!
          </p>
        </div>

        {/* Live Playground Showcase Card */}
        <div className="playground-card-wrapper card card-accent-blue">
          
          {/* Top Category & Score Bar */}
          <div className="playground-topbar">
            
            {/* Category Selector Tabs */}
            <div className="playground-persona-tabs">
              <button
                type="button"
                onClick={() => handleCategoryChange('kid')}
                className={`pg-tab-btn ${activeCategory === 'kid' ? 'active-kid' : ''}`}
              >
                <Gamepad2 size={15} />
                <span>Kids (350)</span>
              </button>

              <button
                type="button"
                onClick={() => handleCategoryChange('normal')}
                className={`pg-tab-btn ${activeCategory === 'normal' ? 'active-normal' : ''}`}
              >
                <User size={15} />
                <span>Adults (350)</span>
              </button>

              <button
                type="button"
                onClick={() => handleCategoryChange('professional')}
                className={`pg-tab-btn ${activeCategory === 'professional' ? 'active-pro' : ''}`}
              >
                <Briefcase size={15} />
                <span>Executive (350)</span>
              </button>
            </div>

            {/* Metrics Counter */}
            <div className="playground-metrics">
              <div className="metric-badge badge-brand">
                <Award size={16} className="text-blue" />
                <span>Score: <strong><AnimatedCounter value={score} /></strong></span>
              </div>
              <div className="metric-badge badge-green">
                <CheckCircle2 size={16} className="text-green" />
                <span>Mastered: <strong><AnimatedCounter value={masteredCount} /></strong></span>
              </div>
              <div className="card-counter-pill">
                <span>Word {currentIndex + 1} of {pool.length}</span>
              </div>
            </div>
          </div>

          <div className="playground-body-grid">
            
            {/* Left: 3D Interactive Flashcard */}
            <div className="flashcard-side">
              <div 
                className={`interactive-3d-card ${isFlipped ? 'is-flipped' : ''}`}
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div className="card-face face-front">
                  <span className="flip-badge">Click Card to Flip 🔄</span>
                  
                  {activeCard.emoji && (
                    <span className="card-front-emoji">{activeCard.emoji}</span>
                  )}
                  
                  <h3 className="card-title-word vocab-word">{activeCard.word}</h3>
                  <span className="card-phonetic-sub">
                    {activeCard.phonetic} {activeCard.pos ? `• ${activeCard.pos}` : ''}
                  </span>

                  <span className="card-subcat-badge">{activeCard.subcategory}</span>
                  
                  <button
                    type="button"
                    onClick={handleSpeech}
                    className="speech-btn-lg"
                    title="Listen to native voice pronunciation"
                  >
                    <Volume2 size={18} />
                    <span>Pronounce Voice</span>
                  </button>
                </div>

                <div className="card-face face-back">
                  <span className="back-category">{activeCard.subcategory} • Context</span>
                  <p className="card-def-text">{activeCard.definition || activeCard.simpleDefinition}</p>
                  
                  {activeCard.example && (
                    <p className="card-example-text">"{activeCard.example}"</p>
                  )}

                  {activeCard.executiveContext && (
                    <p className="card-exec-context">"{activeCard.executiveContext}"</p>
                  )}
                  
                  {activeCard.synonyms && activeCard.synonyms.length > 0 && (
                    <div className="synonym-list">
                      {activeCard.synonyms.slice(0, 4).map((syn) => (
                        <span key={syn} className="syn-tag">{syn}</span>
                      ))}
                    </div>
                  )}

                  {activeCard.whereToUse && activeCard.whereToUse.length > 0 && (
                    <div style={{ marginTop: '0.6rem', fontSize: '0.72rem', color: '#475569', textAlign: 'center' }}>
                      <strong>Where to use:</strong> {activeCard.whereToUse.slice(0, 3).join(' • ')}
                    </div>
                  )}
                </div>
              </div>

              <div className="card-actions-row">
                <button
                  type="button"
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="btn btn-secondary btn-sm"
                >
                  <RotateCcw size={14} />
                  <span>{isFlipped ? 'Show Front' : 'Flip to Meaning'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleNextCard}
                  className="btn btn-secondary btn-sm"
                >
                  <span>Skip Word</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Right: Micro Quiz Challenge */}
            <div className="quiz-side">
              <div className="quiz-container-box">
                <div className="quiz-header">
                  <span className="quiz-tag">ACTIVE PRACTICE DRILL</span>
                  <h4 className="quiz-question">
                    {activeCard.quiz?.question || `Select the correct usage or definition of "${activeCard.word}":`}
                  </h4>
                </div>

                <div className="quiz-options-list">
                  {quizOptions.map((optionText, idx) => {
                    const isSelected = selectedAnswer === idx
                    const isCorrect = idx === correctOptionIndex

                    let btnClass = 'quiz-option-card'
                    if (isSelected) {
                      btnClass += isCorrect ? ' correct-selected animate-success' : ' wrong-selected animate-shake'
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleAnswerClick(idx)}
                        disabled={selectedAnswer !== null}
                        className={btnClass}
                      >
                        <span className="option-index">{String.fromCharCode(65 + idx)}</span>
                        <span className="option-text">{optionText}</span>
                        {isSelected && isCorrect && <CheckCircle2 size={18} className="text-green ml-auto" />}
                        {isSelected && !isCorrect && <XCircle size={18} className="text-red ml-auto" />}
                      </button>
                    )
                  })}
                </div>

                {/* Feedback Banner */}
                {selectedAnswer !== null && (
                  <div className="quiz-feedback-row">
                    {selectedAnswer === correctOptionIndex ? (
                      <div className="feedback-alert alert-success animate-success">
                        <CheckCircle2 size={18} />
                        <span>Correct! +10 Points added to your session score.</span>
                      </div>
                    ) : (
                      <div className="feedback-alert alert-error animate-shake">
                        <XCircle size={18} />
                        <span>Not quite. Review the card meaning and try the next word!</span>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={handleNextCard}
                      className="btn btn-primary btn-next-card"
                    >
                      <span>Next Word ({currentIndex + 2} / {pool.length})</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>

          {/* Bottom Word Bank Promo Callout */}
          <div className="playground-bottom-banner">
            <div className="bottom-banner-text">
              <BookOpen size={18} className="text-indigo" />
              <span>
                Want to search all <strong>1,050 categorized words</strong> with audio speech and filters?
              </span>
            </div>
            {onOpenWordBank && (
              <button
                type="button"
                onClick={onOpenWordBank}
                className="btn btn-primary btn-sm btn-open-full-bank"
              >
                <span>Open Full 1,000+ Word Bank</span>
                <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>

      </div>

      <style>{`
        .playground-section {
          padding: 6rem 0;
          position: relative;
          background: linear-gradient(180deg, #F8FAFC 0%, #EFF6FF 100%);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }

        .playground-card-wrapper {
          padding: 2.5rem;
          background: #FFFFFF;
          border-radius: var(--radius-card);
          box-shadow: 0 20px 45px -5px rgba(37, 99, 235, 0.08);
        }

        .playground-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 2rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid #E2E8F0;
        }

        .playground-persona-tabs {
          display: flex;
          gap: 0.5rem;
          background: #F1F5F9;
          padding: 4px;
          border-radius: 9999px;
        }

        .pg-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.4rem 0.85rem;
          border-radius: 9999px;
          border: none;
          background: transparent;
          color: #64748B;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .pg-tab-btn.active-kid {
          background: #FF6B6B;
          color: #FFFFFF;
          box-shadow: 0 2px 8px rgba(255, 107, 107, 0.4);
        }

        .pg-tab-btn.active-normal {
          background: #6366F1;
          color: #FFFFFF;
          box-shadow: 0 2px 8px rgba(99, 102, 241, 0.4);
        }

        .pg-tab-btn.active-pro {
          background: #0284C7;
          color: #FFFFFF;
          box-shadow: 0 2px 8px rgba(2, 132, 199, 0.4);
        }

        .playground-metrics {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .metric-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.4rem 0.85rem;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .card-counter-pill {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          padding: 0.4rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.775rem;
          font-weight: 700;
          color: #64748B;
        }

        .playground-body-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
          align-items: stretch;
        }

        .flashcard-side {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .interactive-3d-card {
          min-height: 360px;
          perspective: 1000px;
          cursor: pointer;
          position: relative;
        }

        .card-face {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 20px;
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          backface-visibility: hidden;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
          border: 1px solid #E2E8F0;
        }

        .face-front {
          background: linear-gradient(135deg, #FFFFFF 0%, #F8FAFC 100%);
          transform: rotateY(0deg);
        }

        .face-back {
          background: linear-gradient(135deg, #0F172A 0%, #1E293B 100%);
          color: #F8FAFC;
          transform: rotateY(180deg);
        }

        .interactive-3d-card.is-flipped .face-front {
          transform: rotateY(-180deg);
        }

        .interactive-3d-card.is-flipped .face-back {
          transform: rotateY(0deg);
        }

        .flip-badge {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          font-size: 0.75rem;
          font-weight: 700;
          color: #6366F1;
          background: #EEF2FF;
          padding: 0.25rem 0.65rem;
          border-radius: 9999px;
        }

        .card-front-emoji {
          font-size: 3rem;
          margin-bottom: 0.5rem;
        }

        .card-title-word {
          font-size: 2.2rem;
          font-weight: 900;
          color: #0F172A;
          margin-bottom: 0.4rem;
        }

        .card-phonetic-sub {
          font-size: 0.9rem;
          color: #64748B;
          margin-bottom: 0.5rem;
          font-family: monospace;
        }

        .card-subcat-badge {
          background: #F1F5F9;
          color: #475569;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          margin-bottom: 1.25rem;
        }

        .speech-btn-lg {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: #4F46E5;
          color: #FFFFFF;
          border: none;
          padding: 0.6rem 1.25rem;
          border-radius: 9999px;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 14px rgba(79, 70, 229, 0.35);
        }

        .speech-btn-lg:hover {
          transform: translateY(-2px);
          background: #4338CA;
        }

        .back-category {
          font-size: 0.75rem;
          font-weight: 800;
          text-transform: uppercase;
          color: #818CF8;
          letter-spacing: 0.05em;
          margin-bottom: 0.75rem;
        }

        .card-def-text {
          font-size: 1.05rem;
          line-height: 1.5;
          color: #FFFFFF;
          margin-bottom: 1rem;
        }

        .card-example-text {
          font-size: 0.875rem;
          font-style: italic;
          color: #94A3B8;
          margin-bottom: 1rem;
        }

        .card-exec-context {
          font-size: 0.825rem;
          color: #38BDF8;
          background: rgba(56, 189, 248, 0.1);
          padding: 0.5rem 0.75rem;
          border-radius: 8px;
          margin-bottom: 0.75rem;
        }

        .synonym-list {
          display: flex;
          gap: 0.4rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        .syn-tag {
          background: rgba(255, 255, 255, 0.1);
          padding: 0.2rem 0.6rem;
          border-radius: 6px;
          font-size: 0.75rem;
          color: #CBD5E1;
        }

        .card-actions-row {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
        }

        .quiz-side {
          display: flex;
          flex-direction: column;
        }

        .quiz-container-box {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: 20px;
          padding: 2rem;
          height: 100%;
          display: flex;
          flex-direction: column;
        }

        .quiz-header {
          margin-bottom: 1.25rem;
        }

        .quiz-tag {
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          color: #4F46E5;
          letter-spacing: 0.05em;
        }

        .quiz-question {
          font-size: 1.1rem;
          font-weight: 800;
          color: #0F172A;
          margin-top: 0.35rem;
          line-height: 1.4;
        }

        .quiz-options-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }

        .quiz-option-card {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          padding: 0.85rem 1.15rem;
          background: #FFFFFF;
          border: 1px solid #CBD5E1;
          border-radius: 12px;
          color: #1E293B;
          font-size: 0.875rem;
          font-weight: 600;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .quiz-option-card:hover:not(:disabled) {
          border-color: #6366F1;
          background: #F8FAFC;
          transform: translateX(3px);
        }

        .quiz-option-card.correct-selected {
          border-color: #10B981;
          background: #ECFDF5;
          color: #065F46;
          font-weight: 700;
        }

        .quiz-option-card.wrong-selected {
          border-color: #EF4444;
          background: #FEF2F2;
          color: #991B1B;
        }

        .option-index {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: #F1F5F9;
          font-size: 0.75rem;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .quiz-feedback-row {
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .feedback-alert {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.75rem 1rem;
          border-radius: 12px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .alert-success {
          background: #ECFDF5;
          color: #065F46;
          border: 1px solid #A7F3D0;
        }

        .alert-error {
          background: #FEF2F2;
          color: #991B1B;
          border: 1px solid #FECACA;
        }

        .btn-next-card {
          width: 100%;
          padding: 0.85rem;
          font-weight: 700;
        }

        .playground-bottom-banner {
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid #E2E8F0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .bottom-banner-text {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.875rem;
          color: #475569;
        }

        .btn-open-full-bank {
          padding: 0.5rem 1rem;
          font-size: 0.825rem;
          border-radius: 9999px;
        }

        @media (max-width: 900px) {
          .playground-body-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
