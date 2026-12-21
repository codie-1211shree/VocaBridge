import React, { useState, useEffect } from 'react'
import { CheckCircle2, XCircle, BookCheck, RotateCcw, Award } from 'lucide-react'
import confetti from 'canvas-confetti'
import backendApi from '../../services/backendApi'
import { sounds } from '../../utils/soundEffects'

export default function GrammarPractice({ onProgressUpdated }) {
  const [exercises, setExercises] = useState([])
  const [loading, setLoading] = useState(true)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState(null)
  const [blankInput, setBlankInput] = useState('')
  const [blankChecked, setBlankChecked] = useState(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')

  const loadExercises = () => {
    setLoading(true)
    setIndex(0)
    setPicked(null)
    setBlankInput('')
    setBlankChecked(null)
    setScore(0)
    setFinished(false)
    setSaveMsg('')
    backendApi.content.getGrammar()
      .then((res) => setExercises(res.exercises || []))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadExercises()
  }, [])

  const finishSet = async (finalScore) => {
    setFinished(true)
    try {
      const res = await backendApi.activities.saveAttempt({
        activityType: 'grammar',
        activityId: `grammar-${Date.now()}`,
        topic: 'Grammar Practice Quiz',
        score: finalScore,
        maxScore: exercises.length,
        starsAwarded: Math.max(2, finalScore)
      })
      setSaveMsg(`Saved! Score: ${finalScore}/${exercises.length} (${res.accuracy}%) • +${res.starsAwarded} XP`)
      if (res.accuracy >= 70) {
        try { confetti({ particleCount: 55, spread: 60, origin: { y: 0.6 } }) } catch {}
      }
      if (onProgressUpdated) onProgressUpdated(res.user, res.newlyUnlocked)
    } catch {}
  }

  if (loading || exercises.length === 0) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8' }}>Loading grammar exercises...</div>
  }

  const current = exercises[index]

  const handleMcq = (idx) => {
    if (picked !== null) return
    setPicked(idx)
    const correct = idx === current.answerIndex
    if (correct) {
      sounds.playCheer()
      setScore((s) => s + 1)
    } else {
      sounds.playBoing()
    }
  }

  const handleBlankSubmit = (e) => {
    e.preventDefault()
    if (blankChecked !== null || !blankInput.trim()) return
    const val = blankInput.trim().toLowerCase()
    const correct = (current.acceptableAnswers || [current.answer]).some((a) => a.toLowerCase() === val)
    setBlankChecked(correct)
    if (correct) {
      sounds.playCheer()
      setScore((s) => s + 1)
    } else {
      sounds.playBoing()
    }
  }

  const isAnswered = current.type === 'fill_blank' ? blankChecked !== null : picked !== null

  const handleNext = () => {
    if (index < exercises.length - 1) {
      setIndex((i) => i + 1)
      setPicked(null)
      setBlankInput('')
      setBlankChecked(null)
    } else {
      finishSet(score)
    }
  }

  return (
    <div style={{ color: '#F8FAFC' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1rem' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BookCheck size={20} color="#818CF8" /> Grammar Practice Lab
          </h2>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: '#94A3B8' }}>
            Topic-based MCQs, sentence correction, and fill-in-the-blanks with instant scoring.
          </p>
        </div>
        <span style={{ fontWeight: 800, color: '#818CF8' }}>Score: {score} / {exercises.length}</span>
      </div>

      {finished ? (
        <div style={{ background: '#1E293B', border: '1px solid #10B981', borderRadius: '20px', padding: '2rem', textAlign: 'center' }}>
          <Award size={48} color="#10B981" style={{ marginBottom: '0.5rem' }} />
          <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.5rem' }}>Grammar Set Complete!</h3>
          <p style={{ color: '#6EE7B7', fontWeight: 700, marginBottom: '1rem' }}>{saveMsg}</p>
          <button type="button" onClick={loadExercises} style={{ padding: '0.65rem 1.35rem', borderRadius: '999px', border: 'none', background: '#6366F1', color: '#FFF', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <RotateCcw size={15} /> Practice Again
          </button>
        </div>
      ) : (
        <div style={{ background: '#1E293B', border: '1px solid rgba(99,102,241,0.32)', borderRadius: '20px', padding: '1.75rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
            <span style={{ background: 'rgba(99,102,241,0.2)', color: '#C7D2FE', padding: '0.22rem 0.65rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700 }}>
              {current.topic}
            </span>
            <span style={{ background: 'rgba(255,255,255,0.08)', color: '#CBD5E1', padding: '0.22rem 0.65rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase' }}>
              {current.type.replace('_', ' ')}
            </span>
            <span style={{ marginLeft: 'auto', fontSize: '0.82rem', color: '#94A3B8' }}>
              Question {index + 1} of {exercises.length}
            </span>
          </div>

          <h3 style={{ margin: '0 0 1.25rem', fontSize: '1.2rem', lineHeight: 1.5 }}>{current.prompt}</h3>

          {current.type === 'fill_blank' ? (
            <form onSubmit={handleBlankSubmit} style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <input
                type="text"
                value={blankInput}
                onChange={(e) => setBlankInput(e.target.value)}
                placeholder="Type the missing word..."
                disabled={isAnswered}
                style={{ flex: 1, minWidth: '200px', padding: '0.75rem 1rem', borderRadius: '12px', border: '1.5px solid rgba(99,102,241,0.4)', background: 'rgba(15,23,42,0.7)', color: '#FFF', fontSize: '1rem' }}
              />
              {!isAnswered && (
                <button type="submit" style={{ padding: '0.75rem 1.35rem', borderRadius: '12px', border: 'none', background: '#6366F1', color: '#FFF', fontWeight: 700, cursor: 'pointer' }}>
                  Check Answer
                </button>
              )}
              {current.hint && !isAnswered && (
                <div style={{ width: '100%', fontSize: '0.8rem', color: '#94A3B8' }}>Hint: {current.hint}</div>
              )}
            </form>
          ) : (
            <div style={{ display: 'grid', gap: '0.6rem' }}>
              {current.options.map((opt, idx) => {
                const isRight = idx === current.answerIndex
                const isSel = picked === idx
                let border = 'rgba(255,255,255,0.12)'
                let bg = 'rgba(15,23,42,0.55)'
                if (isAnswered) {
                  if (isRight) { border = '#10B981'; bg = 'rgba(16,185,129,0.2)' }
                  else if (isSel) { border = '#EF4444'; bg = 'rgba(239,68,68,0.2)' }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleMcq(idx)}
                    style={{
                      textAlign: 'left', padding: '0.85rem 1rem', borderRadius: '12px', border: `1.5px solid ${border}`,
                      background: bg, color: '#F8FAFC', fontWeight: 600, fontSize: '0.94rem', cursor: isAnswered ? 'default' : 'pointer',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}
                  >
                    <span>{opt}</span>
                    {isAnswered && isRight && <CheckCircle2 size={18} color="#10B981" />}
                    {isAnswered && isSel && !isRight && <XCircle size={18} color="#EF4444" />}
                  </button>
                )
              })}
            </div>
          )}

          {isAnswered && (
            <div style={{ marginTop: '1rem', padding: '0.9rem 1.1rem', borderRadius: '12px', background: 'rgba(99,102,241,0.14)', border: '1px solid rgba(99,102,241,0.35)' }}>
              <div style={{ fontWeight: 800, marginBottom: '0.25rem' }}>
                {current.type === 'fill_blank'
                  ? (blankChecked ? '✅ Spot On!' : `❌ Correct Answer: "${current.answer}"`)
                  : (picked === current.answerIndex ? '✅ Correct!' : '❌ Not quite right.')}
              </div>
              <div style={{ fontSize: '0.88rem', color: '#E2E8F0' }}>{current.explanation}</div>
              <div style={{ marginTop: '0.8rem', textAlign: 'right' }}>
                <button type="button" onClick={handleNext} style={{ padding: '0.6rem 1.25rem', borderRadius: '999px', border: 'none', background: '#10B981', color: '#FFF', fontWeight: 700, cursor: 'pointer' }}>
                  {index < exercises.length - 1 ? 'Next Exercise →' : 'View Final Score'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
