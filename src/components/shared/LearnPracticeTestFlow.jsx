import React, { useState, useEffect } from 'react'
import { BookOpen, BrainCircuit, CheckCircle2, ClipboardCheck, ArrowRight, RotateCcw, XCircle } from 'lucide-react'
import confetti from 'canvas-confetti'
import backendApi from '../../services/backendApi'
import { sounds } from '../../utils/soundEffects'
import WordUsageCard from './WordUsageCard'

export default function LearnPracticeTestFlow({ persona = 'normal', onProgressUpdated }) {
  const [stage, setStage] = useState('learn') // 'learn' | 'practice' | 'test' | 'summary'
  const [words, setWords] = useState([])
  const [loading, setLoading] = useState(true)
  const [learnIdx, setLearnIdx] = useState(0)
  const [practiceIdx, setPracticeIdx] = useState(0)
  const [practiceInput, setPracticeInput] = useState('')
  const [practiceFeedback, setPracticeFeedback] = useState(null)
  const [testIdx, setTestIdx] = useState(0)
  const [testAnswers, setTestAnswers] = useState([]) // [{wordId, correct}]
  const [testPicked, setTestPicked] = useState(null)
  const [saving, setSaving] = useState(false)
  const [savedSummary, setSavedSummary] = useState(null)

  const loadSet = async () => {
    setLoading(true)
    setStage('learn')
    setLearnIdx(0)
    setPracticeIdx(0)
    setPracticeInput('')
    setPracticeFeedback(null)
    setTestIdx(0)
    setTestAnswers([])
    setTestPicked(null)
    setSavedSummary(null)
    try {
      const res = await backendApi.vocab.fetchDailyWords(persona, 5)
      setWords(res.dailyWords || [])
    } catch {
      const fallback = backendApi.vocab.getDailyReview(persona, 5)
      setWords(fallback)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadSet()
  }, [persona])

  const isKid = persona === 'kid'
  const isPro = persona === 'professional'
  const cardBg = isKid ? '#FFFFFF' : isPro ? 'rgba(15,23,42,0.92)' : '#1E293B'
  const borderCol = isKid ? '#232946' : isPro ? 'rgba(6,182,212,0.32)' : 'rgba(99,102,241,0.32)'
  const textCol = isKid ? '#1E293B' : '#F8FAFC'
  const subCol = isKid ? '#475569' : '#94A3B8'
  const accent = isKid ? '#FF5A5F' : isPro ? '#06B6D4' : '#818CF8'

  if (loading || words.length === 0) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: subCol }}>Preparing your Learn → Practice → Test session...</div>
  }

  const currentPractice = words[practiceIdx]
  const currentTest = words[testIdx]

  const checkPractice = async (e) => {
    e.preventDefault()
    const target = currentPractice.word.toLowerCase().trim()
    const guess = practiceInput.toLowerCase().trim()
    const correct = guess === target
    if (correct) sounds.playCheer()
    else sounds.playBoing()
    setPracticeFeedback({ correct, answer: currentPractice.word })
    try {
      await backendApi.revision.submitAttempt(currentPractice.id, correct)
    } catch {}
  }

  const handleTestAnswer = async (optIdx) => {
    if (testPicked !== null) return
    setTestPicked(optIdx)
    const correctIdx = currentTest.practiceExercise?.answerIndex ?? currentTest.quiz?.answerIndex ?? 0
    const isCorrect = optIdx === correctIdx
    if (isCorrect) sounds.playCheer()
    else sounds.playBoing()

    const nextAnswers = [...testAnswers, { wordId: currentTest.id, correct: isCorrect }]
    setTestAnswers(nextAnswers)

    if (testIdx === words.length - 1) {
      setSaving(true)
      const score = nextAnswers.filter((a) => a.correct).length
      try {
        const res = await backendApi.activities.saveAttempt({
          activityType: 'daily_quiz',
          activityId: `lpt-${persona}-${new Date().toISOString().slice(0, 10)}`,
          topic: `${persona === 'kid' ? 'Kids' : persona === 'professional' ? 'Executive' : 'Adult'} Learn-Practice-Test Assessment`,
          score,
          maxScore: words.length,
          wordResults: nextAnswers
        })
        setSavedSummary({ score, total: words.length, accuracy: res.accuracy, stars: res.starsAwarded, badges: res.newlyUnlocked || [] })
        if (res.accuracy >= 60) {
          try { confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } }) } catch {}
        }
        if (onProgressUpdated) onProgressUpdated(res.user, res.newlyUnlocked)
      } catch (err) {
        setSavedSummary({ score, total: words.length, accuracy: Math.round((score / words.length) * 100), stars: 0, badges: [] })
      } finally {
        setSaving(false)
      }
    }
  }

  return (
    <div style={{ color: textCol, display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      {/* Stage Stepper */}
      <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap', alignItems: 'center' }}>
        {[
          { id: 'learn', label: '1. LEARN', icon: BookOpen },
          { id: 'practice', label: '2. PRACTICE', icon: BrainCircuit },
          { id: 'test', label: '3. TEST', icon: ClipboardCheck }
        ].map((st) => {
          const Icon = st.icon
          const active = stage === st.id
          return (
            <button
              key={st.id}
              type="button"
              onClick={() => { sounds.playClick(); setStage(st.id) }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.45rem',
                padding: '0.6rem 1.15rem', borderRadius: '999px', fontWeight: 800, fontSize: '0.84rem',
                cursor: 'pointer',
                border: `${isKid ? '2.5px' : '1px'} solid ${active ? accent : borderCol}`,
                background: active ? accent : cardBg,
                color: active ? '#FFF' : textCol
              }}
            >
              <Icon size={15} /> {st.label}
            </button>
          )
        })}
      </div>

      {/* LEARN STAGE */}
      {stage === 'learn' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: subCol }}>
              Word {learnIdx + 1} of {words.length}
            </span>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              {words.map((w, i) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setLearnIdx(i)}
                  style={{
                    padding: '0.3rem 0.7rem', borderRadius: '999px', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 700,
                    border: `1px solid ${i === learnIdx ? accent : borderCol}`,
                    background: i === learnIdx ? accent : 'transparent',
                    color: i === learnIdx ? '#FFF' : textCol
                  }}
                >
                  {w.word}
                </button>
              ))}
            </div>
          </div>

          <WordUsageCard
            key={words[learnIdx].id}
            wordData={words[learnIdx]}
            persona={persona}
            isDaily={learnIdx === 0}
            onProgressUpdated={onProgressUpdated}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
            {learnIdx < words.length - 1 ? (
              <button type="button" onClick={() => setLearnIdx((i) => i + 1)} style={{ padding: '0.65rem 1.25rem', borderRadius: '999px', background: accent, color: '#FFF', border: 'none', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                Next Word <ArrowRight size={16} />
              </button>
            ) : (
              <button type="button" onClick={() => setStage('practice')} style={{ padding: '0.65rem 1.35rem', borderRadius: '999px', background: '#10B981', color: '#FFF', border: 'none', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                Proceed to Practice <ArrowRight size={16} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* PRACTICE STAGE */}
      {stage === 'practice' && (
        <div style={{ background: cardBg, border: `${isKid ? '3px' : '1px'} solid ${borderCol}`, borderRadius: '20px', padding: '1.5rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: accent, marginBottom: '0.4rem' }}>
            Recall Practice ({practiceIdx + 1} / {words.length})
          </div>
          <h3 style={{ margin: '0 0 0.5rem', fontSize: '1.25rem' }}>Type the word that matches this meaning:</h3>
          <p style={{ fontSize: '1.02rem', color: subCol, marginBottom: '0.75rem' }}>
            {currentPractice.emoji ? `${currentPractice.emoji} ` : ''}
            <strong>"{currentPractice.meaning}"</strong>
          </p>
          <p style={{ fontSize: '0.82rem', color: subCol, marginBottom: '1rem' }}>
            Hint: Starts with <strong>{currentPractice.word[0].toUpperCase()}</strong> ({currentPractice.word.length} letters)
          </p>
          <form onSubmit={checkPractice} style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
            <input
              type="text"
              value={practiceInput}
              onChange={(e) => setPracticeInput(e.target.value)}
              placeholder="Type your answer..."
              disabled={practiceFeedback !== null}
              style={{
                flex: 1, minWidth: '200px', padding: '0.75rem 1rem', borderRadius: '12px',
                border: `1.5px solid ${borderCol}`, background: isKid ? '#F8FAFC' : 'rgba(15,23,42,0.7)',
                color: textCol, fontSize: '1rem', fontWeight: 600
              }}
            />
            {practiceFeedback === null ? (
              <button type="submit" style={{ padding: '0.75rem 1.35rem', borderRadius: '12px', background: accent, color: '#FFF', border: 'none', fontWeight: 800, cursor: 'pointer' }}>
                Check Answer
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setPracticeFeedback(null)
                  setPracticeInput('')
                  if (practiceIdx < words.length - 1) setPracticeIdx((i) => i + 1)
                  else setStage('test')
                }}
                style={{ padding: '0.75rem 1.35rem', borderRadius: '12px', background: '#10B981', color: '#FFF', border: 'none', fontWeight: 800, cursor: 'pointer' }}
              >
                {practiceIdx < words.length - 1 ? 'Next Word →' : 'Start Final Test →'}
              </button>
            )}
          </form>
          {practiceFeedback && (
            <div style={{ marginTop: '0.85rem', padding: '0.75rem 1rem', borderRadius: '12px', background: practiceFeedback.correct ? 'rgba(16,185,129,0.16)' : 'rgba(239,68,68,0.16)', fontWeight: 700, fontSize: '0.92rem' }}>
              {practiceFeedback.correct ? `✅ Awesome! "${practiceFeedback.answer}" is exact!` : `❌ Not quite — the answer is "${practiceFeedback.answer}". Saved to Smart Revision!`}
            </div>
          )}
        </div>
      )}

      {/* TEST STAGE */}
      {stage === 'test' && (
        <div style={{ background: cardBg, border: `${isKid ? '3px' : '1px'} solid ${borderCol}`, borderRadius: '20px', padding: '1.5rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, color: accent, marginBottom: '0.4rem' }}>
            Assessment Question {testIdx + 1} / {words.length}
          </div>
          <h3 style={{ margin: '0 0 1rem', fontSize: '1.25rem' }}>
            {currentTest.emoji ? `${currentTest.emoji} ` : ''}
            {currentTest.practiceExercise?.prompt || currentTest.quiz?.question || `What does "${currentTest.word}" mean?`}
          </h3>
          <div style={{ display: 'grid', gap: '0.6rem' }}>
            {(currentTest.practiceExercise?.options || currentTest.quiz?.options || []).map((opt, idx) => {
              const correctIdx = currentTest.practiceExercise?.answerIndex ?? currentTest.quiz?.answerIndex ?? 0
              const picked = testPicked === idx
              const isRight = idx === correctIdx
              let border = borderCol
              let bg = isKid ? '#F8FAFC' : 'rgba(15,23,42,0.55)'
              if (testPicked !== null) {
                if (isRight) { border = '#10B981'; bg = 'rgba(16,185,129,0.2)' }
                else if (picked) { border = '#EF4444'; bg = 'rgba(239,68,68,0.2)' }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleTestAnswer(idx)}
                  style={{
                    textAlign: 'left', padding: '0.8rem 1rem', borderRadius: '12px', border: `1.5px solid ${border}`,
                    background: bg, color: textCol, fontWeight: 600, fontSize: '0.94rem', cursor: testPicked === null ? 'pointer' : 'default',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                  }}
                >
                  <span>{opt}</span>
                  {testPicked !== null && isRight && <CheckCircle2 size={18} color="#10B981" />}
                  {testPicked !== null && picked && !isRight && <XCircle size={18} color="#EF4444" />}
                </button>
              )
            })}
          </div>
          {testPicked !== null && (
            <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                disabled={saving}
                onClick={() => {
                  if (testIdx < words.length - 1) {
                    setTestPicked(null)
                    setTestIdx((i) => i + 1)
                  } else {
                    setStage('summary')
                  }
                }}
                style={{ padding: '0.7rem 1.35rem', borderRadius: '999px', background: '#10B981', color: '#FFF', border: 'none', fontWeight: 800, cursor: 'pointer' }}
              >
                {testIdx < words.length - 1 ? 'Next Question →' : 'View Results'}
              </button>
            </div>
          )}
        </div>
      )}

      {/* SUMMARY STAGE */}
      {stage === 'summary' && savedSummary && (
        <div style={{ background: cardBg, border: `${isKid ? '3px' : '1px'} solid #10B981`, borderRadius: '20px', padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>{savedSummary.accuracy >= 80 ? '🏆' : '🌟'}</div>
          <h2 style={{ margin: '0 0 0.4rem' }}>Cycle Complete! Score: {savedSummary.score} / {savedSummary.total}</h2>
          <p style={{ color: subCol, marginBottom: '1rem' }}>
            Accuracy: <strong>{savedSummary.accuracy}%</strong> • Awarded <strong>+{savedSummary.stars} stars/XP</strong> • Saved to database!
          </p>
          {savedSummary.badges?.length > 0 && (
            <div style={{ marginBottom: '1rem', color: '#F59E0B', fontWeight: 700 }}>
              New Badge Unlocked: {savedSummary.badges.map((b) => `${b.emoji} ${b.title}`).join(', ')}
            </div>
          )}
          <button type="button" onClick={loadSet} style={{ padding: '0.7rem 1.4rem', borderRadius: '999px', background: accent, color: '#FFF', border: 'none', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <RotateCcw size={16} /> Start Another Cycle
          </button>
        </div>
      )}
    </div>
  )
}
