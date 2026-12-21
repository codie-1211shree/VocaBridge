import React, { useState, useEffect, useCallback } from 'react'
import confetti from 'canvas-confetti'
import { Volume2, Lightbulb, RotateCcw, CheckCircle2, ArrowRight, Trophy } from 'lucide-react'
import { sounds } from '../../../utils/soundEffects'
import backendApi from '../../../services/backendApi'

function buildMasked(word, revealIndices) {
  return word.split('').map((ch, idx) => (revealIndices.has(idx) || ch === ' ' ? ch : '_')).join(' ')
}

export default function SpellingChallengeGame({ onEarnStar, onSaved }) {
  const [words, setWords] = useState([])
  const [index, setIndex] = useState(0)
  const [guess, setGuess] = useState('')
  const [revealSet, setRevealSet] = useState(new Set([0]))
  const [attempts, setAttempts] = useState(0)
  const [score, setScore] = useState(0)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [feedback, setFeedback] = useState(null)
  const [wordResults, setWordResults] = useState([])
  const [finished, setFinished] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')

  const startRound = useCallback(async () => {
    setIndex(0)
    setGuess('')
    setAttempts(0)
    setScore(0)
    setHintsUsed(0)
    setFeedback(null)
    setWordResults([])
    setFinished(false)
    setSaveMsg('')
    let pool = []
    try {
      const res = await backendApi.vocab.fetchWords({ category: 'kid', limit: 60 })
      pool = (res.items || []).filter((w) => w.word && w.word.length >= 3 && w.word.length <= 10 && /^[A-Za-z]+$/.test(w.word))
    } catch {
      pool = backendApi.vocab.getRandomQuizWords('kid', 20).filter((w) => /^[A-Za-z]+$/.test(w.word))
    }
    const chosen = [...pool].sort(() => Math.random() - 0.5).slice(0, 5)
    setWords(chosen)
    if (chosen[0]) {
      const initial = new Set([0])
      if (chosen[0].word.length >= 5) initial.add(chosen[0].word.length - 1)
      setRevealSet(initial)
    }
  }, [])

  useEffect(() => {
    startRound()
  }, [startRound])

  const current = words[index]

  const giveHint = () => {
    if (!current || feedback?.done) return
    sounds.playPop()
    const hidden = current.word.split('').map((_, i) => i).filter((i) => !revealSet.has(i))
    if (hidden.length > 0) {
      const next = new Set(revealSet)
      next.add(hidden[0])
      setRevealSet(next)
      setHintsUsed((h) => h + 1)
      sounds.speakText(`Hint: letter ${hidden[0] + 1} is ${current.word[hidden[0]]}`)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!current || !guess.trim() || feedback?.done) return
    const nextAttempts = attempts + 1
    setAttempts(nextAttempts)
    const isCorrect = guess.trim().toLowerCase() === current.word.toLowerCase()

    if (isCorrect) {
      sounds.playStarChime()
      sounds.speakText(`Awesome spelling! ${current.word}!`)
      try { confetti({ particleCount: 45, spread: 55, origin: { y: 0.65 } }) } catch {}
      setScore((s) => s + 1)
      setWordResults((r) => [...r, { wordId: current.id, correct: true }])
      setFeedback({ ok: true, done: true, text: `🌟 Correct! You spelled "${current.word}"!` })
    } else {
      sounds.playBoing()
      setFeedback({ ok: false, done: false, text: `Almost! Check the picture clue and try again!` })
    }
  }

  const handleSkipOrNext = async () => {
    const finalResults = feedback?.ok
      ? wordResults
      : [...wordResults, { wordId: current.id, correct: false }]
    if (!feedback?.ok) setWordResults(finalResults)

    if (index < words.length - 1) {
      const nextIdx = index + 1
      const nextW = words[nextIdx]
      const initial = new Set([0])
      if (nextW.word.length >= 5) initial.add(nextW.word.length - 1)
      setIndex(nextIdx)
      setRevealSet(initial)
      setGuess('')
      setFeedback(null)
    } else {
      setFinished(true)
      const earned = Math.max(2, score)
      try {
        const res = await backendApi.activities.saveAttempt({
          activityType: 'spelling_challenge',
          activityId: `spell-${Date.now()}`,
          topic: 'Spelling Challenge Game',
          score,
          maxScore: words.length,
          starsAwarded: earned,
          details: { attempts, hintsUsed },
          wordResults: finalResults
        })
        setSaveMsg(`Saved! Accuracy: ${res.accuracy}% • +${res.starsAwarded} ⭐`)
        if (onSaved) onSaved(res.user, res.newlyUnlocked)
      } catch {
        if (onEarnStar) onEarnStar(earned)
      }
    }
  }

  if (!current) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading spelling words...</div>

  return (
    <div style={{ padding: '0.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
        <div>
          <span style={{ background: '#D0EBFF', color: '#1864AB', padding: '0.25rem 0.75rem', borderRadius: '999px', fontWeight: 800, fontSize: '0.8rem' }}>
            ✏️ Game 2: Spelling Challenge
          </span>
          <h3 style={{ margin: '0.4rem 0 0', fontSize: '1.45rem', color: '#232946' }}>Fill in the Missing Letters!</h3>
        </div>
        <div style={{ fontWeight: 800, display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
          <span style={{ color: '#059669' }}>Score: {score}/{words.length}</span>
          <span style={{ color: '#4F46E5' }}>Attempts: {attempts}</span>
          <span style={{ color: '#D97706' }}>Hints: {hintsUsed}</span>
        </div>
      </div>

      {finished ? (
        <div style={{ background: '#EFF6FF', border: '3px solid #3A86FF', borderRadius: '20px', padding: '2rem', textAlign: 'center' }}>
          <Trophy size={48} color="#F59E0B" style={{ marginBottom: '0.5rem' }} />
          <h2 style={{ color: '#1E40AF', margin: '0 0 0.5rem' }}>Spelling Star! {score} / {words.length}</h2>
          <p style={{ fontWeight: 700, color: '#1D4ED8', marginBottom: '1rem' }}>
            Attempts: {attempts} • Hints used: {hintsUsed} • {saveMsg}
          </p>
          <button type="button" onClick={startRound} className="btn-bubble btn-bubble-yellow" style={{ padding: '0.75rem 1.75rem' }}>
            <RotateCcw size={16} /> Play Again!
          </button>
        </div>
      ) : (
        <div style={{ background: '#FFF9DB', border: '3px solid #232946', borderRadius: '20px', padding: '1.75rem', textAlign: 'center', boxShadow: '0 6px 0 #232946' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#92400E', marginBottom: '0.5rem' }}>
            Word {index + 1} of {words.length}
          </div>
          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>{current.emoji || '✨'}</div>
          <p style={{ fontWeight: 700, color: '#334155', marginBottom: '0.75rem' }}>
            {current.simpleDefinition || current.meaning}
          </p>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, letterSpacing: '0.18em', color: '#1E293B', fontFamily: 'monospace', marginBottom: '1rem' }}>
            {buildMasked(current.word.toUpperCase(), revealSet)}
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', marginBottom: '1.1rem', flexWrap: 'wrap' }}>
            <button type="button" onClick={() => sounds.speakText(current.word)} className="btn-bubble btn-bubble-white" style={{ padding: '0.45rem 1rem', fontSize: '0.9rem' }}>
              <Volume2 size={16} /> Hear Word
            </button>
            <button type="button" onClick={giveHint} className="btn-bubble btn-bubble-purple" style={{ padding: '0.45rem 1rem', fontSize: '0.9rem' }}>
              <Lightbulb size={16} /> Give Hint
            </button>
          </div>

          <form onSubmit={handleSubmit} style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <input
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Type full word..."
              disabled={Boolean(feedback?.done)}
              style={{
                padding: '0.75rem 1.2rem', borderRadius: '14px', border: '3px solid #232946',
                fontSize: '1.15rem', fontWeight: 800, textAlign: 'center', minWidth: '210px', background: '#FFFFFF'
              }}
            />
            {!feedback?.done ? (
              <button type="submit" className="btn-bubble btn-bubble-yellow" style={{ padding: '0.75rem 1.4rem' }}>
                Check Spelling ✓
              </button>
            ) : (
              <button type="button" onClick={handleSkipOrNext} className="btn-bubble btn-bubble-blue" style={{ padding: '0.75rem 1.4rem' }}>
                {index < words.length - 1 ? 'Next Word' : 'See Results'} <ArrowRight size={16} />
              </button>
            )}
          </form>

          {feedback && (
            <div style={{ marginTop: '1rem', fontWeight: 800, color: feedback.ok ? '#059669' : '#DC2626', fontSize: '1rem' }}>
              {feedback.text}
            </div>
          )}

          {!feedback?.done && (
            <div style={{ marginTop: '0.75rem' }}>
              <button type="button" onClick={handleSkipOrNext} style={{ background: 'transparent', border: 'none', color: '#64748B', fontWeight: 700, cursor: 'pointer', textDecoration: 'underline', fontSize: '0.85rem' }}>
                Skip word (reveal next)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
