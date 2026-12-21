import React, { useState, useEffect, useCallback } from 'react'
import confetti from 'canvas-confetti'
import { Volume2, CheckCircle2, XCircle, RotateCcw, Trophy, ArrowRight } from 'lucide-react'
import { sounds } from '../../../utils/soundEffects'
import backendApi from '../../../services/backendApi'

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

export default function PictureQuizGame({ onEarnStar, onSaved }) {
  const [questions, setQuestions] = useState([])
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [results, setResults] = useState([])
  const [finished, setFinished] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')
  const [badges, setBadges] = useState([])

  const startQuiz = useCallback(async () => {
    setIndex(0)
    setPicked(null)
    setScore(0)
    setResults([])
    setFinished(false)
    setSaveMsg('')
    setBadges([])
    let pool = []
    try {
      const res = await backendApi.vocab.fetchWords({ category: 'kid', limit: 60 })
      pool = (res.items || []).filter((w) => w.emoji)
    } catch {
      pool = backendApi.vocab.getRandomQuizWords('kid', 30)
    }
    const chosen = shuffle(pool).slice(0, 5)
    const built = chosen.map((target) => {
      const distractors = shuffle(pool.filter((w) => w.id !== target.id)).slice(0, 3)
      return { target, options: shuffle([target, ...distractors]) }
    })
    setQuestions(built)
  }, [])

  useEffect(() => {
    startQuiz()
  }, [startQuiz])

  const current = questions[index]

  const handleSelect = async (opt) => {
    if (picked !== null || !current) return
    setPicked(opt.id)
    const isCorrect = opt.id === current.target.id
    const nextScore = isCorrect ? score + 1 : score
    const nextResults = [...results, { wordId: current.target.id, correct: isCorrect }]
    setResults(nextResults)

    if (isCorrect) {
      setScore(nextScore)
      sounds.playStarChime()
      sounds.speakText(`Yay! That is ${current.target.word}!`)
      try { confetti({ particleCount: 45, spread: 60, origin: { y: 0.6 } }) } catch {}
    } else {
      sounds.playBoing()
      sounds.speakText(`Oops! That picture is ${current.target.word}.`)
    }

    if (index === questions.length - 1) {
      const earned = Math.max(2, nextScore)
      try {
        const res = await backendApi.activities.saveAttempt({
          activityType: 'picture_quiz',
          activityId: `pic-quiz-${Date.now()}`,
          topic: 'Picture Quiz Game',
          score: nextScore,
          maxScore: questions.length,
          starsAwarded: earned,
          wordResults: nextResults
        })
        setSaveMsg(`Saved! Accuracy: ${res.accuracy}% • +${res.starsAwarded} ⭐`)
        setBadges(res.newlyUnlocked || [])
        if (onSaved) onSaved(res.user, res.newlyUnlocked)
      } catch {
        if (onEarnStar) onEarnStar(earned)
      }
    }
  }

  const handleNext = () => {
    if (index < questions.length - 1) {
      setIndex((i) => i + 1)
      setPicked(null)
    } else {
      setFinished(true)
    }
  }

  if (!current) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading picture quiz...</div>

  return (
    <div style={{ padding: '0.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
        <div>
          <span style={{ background: '#C3FAE8', color: '#087F5B', padding: '0.25rem 0.75rem', borderRadius: '999px', fontWeight: 800, fontSize: '0.8rem' }}>
            🖼️ Game 3: Picture Quiz
          </span>
          <h3 style={{ margin: '0.4rem 0 0', fontSize: '1.45rem', color: '#232946' }}>What Word Matches This Picture?</h3>
        </div>
        <span style={{ fontWeight: 800, color: '#059669' }}>
          Score: {score}/{questions.length}
        </span>
      </div>

      {finished ? (
        <div style={{ background: '#ECFDF5', border: '3px solid #10B981', borderRadius: '20px', padding: '2rem', textAlign: 'center' }}>
          <Trophy size={48} color="#F59E0B" style={{ marginBottom: '0.5rem' }} />
          <h2 style={{ color: '#065F46', margin: '0 0 0.5rem' }}>Picture Quiz Master! {score} / {questions.length}</h2>
          <p style={{ fontWeight: 700, color: '#047857', marginBottom: '0.75rem' }}>{saveMsg}</p>
          {badges.length > 0 && (
            <p style={{ color: '#B45309', fontWeight: 800, marginBottom: '1rem' }}>
              🎉 New Badge: {badges.map((b) => `${b.emoji} ${b.title}`).join(', ')}
            </p>
          )}
          <button type="button" onClick={startQuiz} className="btn-bubble btn-bubble-yellow" style={{ padding: '0.75rem 1.75rem' }}>
            <RotateCcw size={16} /> Play Again!
          </button>
        </div>
      ) : (
        <div style={{ background: '#FFFFFF', border: '3px solid #232946', borderRadius: '20px', padding: '1.75rem', textAlign: 'center', boxShadow: '0 6px 0 #232946' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#64748B', marginBottom: '0.4rem' }}>
            Question {index + 1} of {questions.length}
          </div>
          <div style={{ fontSize: '5.5rem', lineHeight: 1.2, marginBottom: '0.5rem' }}>{current.target.emoji || '🌟'}</div>
          <p style={{ color: '#475569', fontWeight: 600, marginBottom: '0.75rem' }}>
            Clue: "{current.target.simpleDefinition || current.target.meaning}"
          </p>
          <button
            type="button"
            onClick={() => sounds.speakText(current.target.simpleDefinition || current.target.meaning)}
            className="btn-bubble btn-bubble-white"
            style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem', marginBottom: '1.25rem' }}
          >
            <Volume2 size={15} /> Read Clue
          </button>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem' }}>
            {current.options.map((opt) => {
              const isSelected = picked === opt.id
              const isRight = opt.id === current.target.id
              let bg = '#F8FAFC'
              let border = '#232946'
              if (picked !== null) {
                if (isRight) { bg = '#D1FAE5'; border = '#10B981' }
                else if (isSelected) { bg = '#FEE2E2'; border = '#EF4444' }
              }
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelect(opt)}
                  style={{
                    padding: '1rem', borderRadius: '14px', border: `3px solid ${border}`, background: bg,
                    color: '#232946', fontSize: '1.15rem', fontWeight: 800, cursor: picked === null ? 'pointer' : 'default',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem',
                    boxShadow: '0 4px 0 #232946'
                  }}
                >
                  <span>{opt.word}</span>
                  {picked !== null && isRight && <CheckCircle2 size={18} color="#10B981" />}
                  {picked !== null && isSelected && !isRight && <XCircle size={18} color="#EF4444" />}
                </button>
              )
            })}
          </div>

          {picked !== null && (
            <div style={{ marginTop: '1.25rem' }}>
              <button type="button" onClick={handleNext} className="btn-bubble btn-bubble-blue" style={{ padding: '0.7rem 1.5rem' }}>
                {index < questions.length - 1 ? 'Next Picture' : 'See Final Score'} <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
