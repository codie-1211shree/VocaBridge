import React, { useState, useEffect, useCallback } from 'react'
import confetti from 'canvas-confetti'
import { RotateCcw, Volume2, CheckCircle2, XCircle, Trophy } from 'lucide-react'
import { sounds } from '../../../utils/soundEffects'
import backendApi from '../../../services/backendApi'

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

export default function WordMatchingGame({ onEarnStar, onSaved }) {
  const [pairs, setPairs] = useState([])
  const [rightItems, setRightItems] = useState([])
  const [selectedWordId, setSelectedWordId] = useState(null)
  const [matchedIds, setMatchedIds] = useState([])
  const [wrongPair, setWrongPair] = useState(null)
  const [attempts, setAttempts] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)
  const [wordResults, setWordResults] = useState([])
  const [finished, setFinished] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')

  const startRound = useCallback(async () => {
    setSelectedWordId(null)
    setMatchedIds([])
    setWrongPair(null)
    setAttempts(0)
    setCorrectCount(0)
    setWordResults([])
    setFinished(false)
    setSaveMsg('')
    let pool = []
    try {
      const res = await backendApi.vocab.fetchWords({ category: 'kid', limit: 40 })
      pool = res.items || []
    } catch {
      pool = backendApi.vocab.getRandomQuizWords('kid', 20)
    }
    const chosen = shuffle(pool).slice(0, 5)
    setPairs(chosen)
    setRightItems(shuffle(chosen))
  }, [])

  useEffect(() => {
    startRound()
  }, [startRound])

  const finishGame = async (finalCorrect, finalAttempts, finalResults) => {
    setFinished(true)
    sounds.playCheer()
    try { confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } }) } catch {}
    const earned = Math.max(2, finalCorrect)
    try {
      const res = await backendApi.activities.saveAttempt({
        activityType: 'word_matching',
        activityId: `word-match-${Date.now()}`,
        topic: 'Word Matching Game',
        score: finalCorrect,
        maxScore: Math.max(1, finalAttempts),
        starsAwarded: earned,
        wordResults: finalResults
      })
      setSaveMsg(`Saved! Accuracy: ${res.accuracy}% • +${res.starsAwarded} ⭐`)
      if (onSaved) onSaved(res.user, res.newlyUnlocked)
    } catch (err) {
      setSaveMsg('Played! Sign in to save your score.')
      if (onEarnStar) onEarnStar(earned)
    }
  }

  const handlePickMeaning = (item) => {
    if (selectedWordId === null || matchedIds.includes(item.id)) return
    const nextAttempts = attempts + 1
    setAttempts(nextAttempts)

    if (item.id === selectedWordId) {
      sounds.playStarChime()
      sounds.speakText(`Yay! ${item.word}!`)
      const nextMatched = [...matchedIds, item.id]
      const nextCorrect = correctCount + 1
      const nextResults = [...wordResults, { wordId: item.id, correct: true }]
      setMatchedIds(nextMatched)
      setCorrectCount(nextCorrect)
      setWordResults(nextResults)
      setSelectedWordId(null)
      setWrongPair(null)

      if (nextMatched.length === pairs.length && pairs.length > 0) {
        finishGame(nextCorrect, nextAttempts, nextResults)
      }
    } else {
      sounds.playBoing()
      setWrongPair({ wordId: selectedWordId, targetId: item.id })
      setWordResults((prev) => [...prev, { wordId: selectedWordId, correct: false }])
      setTimeout(() => setWrongPair(null), 700)
    }
  }

  return (
    <div style={{ padding: '0.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
        <div>
          <span style={{ background: '#FFE3E3', color: '#C92A2A', padding: '0.25rem 0.75rem', borderRadius: '999px', fontWeight: 800, fontSize: '0.8rem' }}>
            🧩 Game 1: Word Matching
          </span>
          <h3 style={{ margin: '0.4rem 0 0', fontSize: '1.45rem', color: '#232946' }}>
            Match each Word with its Picture & Meaning!
          </h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontWeight: 800 }}>
          <span style={{ color: '#059669' }}>Matched: {matchedIds.length}/{pairs.length}</span>
          <span style={{ color: '#4F46E5' }}>Tries: {attempts}</span>
          <button type="button" onClick={startRound} className="btn-bubble btn-bubble-white" style={{ padding: '0.4rem 0.9rem', fontSize: '0.85rem' }}>
            <RotateCcw size={15} /> New Round
          </button>
        </div>
      </div>

      {finished ? (
        <div style={{ background: '#ECFDF5', border: '3px solid #10B981', borderRadius: '20px', padding: '2rem', textAlign: 'center' }}>
          <Trophy size={48} color="#F59E0B" style={{ marginBottom: '0.5rem' }} />
          <h2 style={{ color: '#065F46', margin: '0 0 0.5rem' }}>Super Job! All Pairs Matched!</h2>
          <p style={{ fontWeight: 700, color: '#047857', marginBottom: '1rem' }}>
            Score: {correctCount} correct in {attempts} tries! {saveMsg}
          </p>
          <button type="button" onClick={startRound} className="btn-bubble btn-bubble-yellow" style={{ padding: '0.75rem 1.75rem' }}>
            Play Again! 🎉
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.25rem' }}>
          {/* Left column: Words */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div style={{ fontWeight: 800, color: '#475569', fontSize: '0.85rem' }}>1. Tap a Word:</div>
            {pairs.map((item) => {
              const matched = matchedIds.includes(item.id)
              const selected = selectedWordId === item.id
              const wrong = wrongPair?.wordId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={matched}
                  onClick={() => {
                    sounds.playPop()
                    sounds.speakText(item.word)
                    setSelectedWordId(item.id)
                  }}
                  style={{
                    padding: '0.85rem 1rem', borderRadius: '14px', textAlign: 'left',
                    border: `3px solid ${matched ? '#10B981' : wrong ? '#EF4444' : selected ? '#3A86FF' : '#232946'}`,
                    background: matched ? '#D1FAE5' : wrong ? '#FEE2E2' : selected ? '#DBEAFE' : '#FFFFFF',
                    color: '#232946', fontWeight: 800, fontSize: '1.05rem', cursor: matched ? 'default' : 'pointer',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    boxShadow: matched ? 'none' : '0 4px 0 #232946'
                  }}
                >
                  <span>{item.word}</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    {matched ? <CheckCircle2 size={18} color="#10B981" /> : wrong ? <XCircle size={18} color="#EF4444" /> : <Volume2 size={16} color="#3A86FF" />}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Right column: Pictures & Meanings */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div style={{ fontWeight: 800, color: '#475569', fontSize: '0.85rem' }}>2. Tap its Matching Picture & Meaning:</div>
            {rightItems.map((item) => {
              const matched = matchedIds.includes(item.id)
              const wrong = wrongPair?.targetId === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={matched || selectedWordId === null}
                  onClick={() => handlePickMeaning(item)}
                  style={{
                    padding: '0.8rem 1rem', borderRadius: '14px', textAlign: 'left',
                    border: `3px solid ${matched ? '#10B981' : wrong ? '#EF4444' : '#232946'}`,
                    background: matched ? '#D1FAE5' : wrong ? '#FEE2E2' : '#FFFBEB',
                    color: '#232946', fontWeight: 600, fontSize: '0.9rem', cursor: matched || selectedWordId === null ? 'default' : 'pointer',
                    display: 'flex', alignItems: 'center', gap: '0.7rem',
                    boxShadow: matched ? 'none' : '0 4px 0 #232946'
                  }}
                >
                  <span style={{ fontSize: '1.85rem', flexShrink: 0 }}>{item.emoji || '✨'}</span>
                  <span style={{ flex: 1 }}>{item.simpleDefinition || item.meaning || item.definition}</span>
                  {matched && <CheckCircle2 size={18} color="#10B981" />}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
