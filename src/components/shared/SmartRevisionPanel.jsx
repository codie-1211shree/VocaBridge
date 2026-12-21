import React, { useState, useEffect, useCallback } from 'react'
import { RotateCcw, CheckCircle2, Flag, Volume2, Award, Clock, PlusCircle, Eye } from 'lucide-react'
import backendApi from '../../services/backendApi'
import { sounds } from '../../utils/soundEffects'

export default function SmartRevisionPanel({ persona = 'normal', onProgressUpdated }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('due') // 'due' | 'difficult' | 'learning' | 'mastered' | 'discover'
  const [revealedIds, setRevealedIds] = useState(new Set())
  const [busyId, setBusyId] = useState(null)
  const [toast, setToast] = useState('')

  const loadQueue = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await backendApi.revision.getQueue()
      setData(res)
    } catch (err) {
      setError(err.message || 'Could not load revision queue.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadQueue()
  }, [loadQueue])

  const isKid = persona === 'kid'
  const isPro = persona === 'professional'
  const cardBg = isKid ? '#FFFFFF' : isPro ? 'rgba(15,23,42,0.9)' : '#1E293B'
  const textCol = isKid ? '#1E293B' : '#F8FAFC'
  const subCol = isKid ? '#475569' : '#94A3B8'
  const accent = isKid ? '#FF5A5F' : isPro ? '#06B6D4' : '#818CF8'
  const borderCol = isKid ? '#232946' : isPro ? 'rgba(6,182,212,0.28)' : 'rgba(99,102,241,0.28)'

  const handleSpeak = (text) => {
    sounds.playClick()
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.rate = isKid ? 0.85 : 0.92
      window.speechSynthesis.speak(u)
    }
  }

  const handleAttempt = async (wordId, isCorrect, action = null) => {
    setBusyId(wordId)
    setToast('')
    try {
      const res = await backendApi.revision.submitAttempt(wordId, isCorrect, action)
      if (isCorrect || action === 'master') sounds.playCheer()
      else sounds.playBoing()
      setToast(
        action === 'master'
          ? 'Word marked Mastered! Next review in 30 days.'
          : isCorrect
            ? `Great recall! Next review scheduled in ${res.result.intervalDays} day(s).`
            : 'Added to Difficult list for review tomorrow!'
      )
      setRevealedIds((prev) => {
        const next = new Set(prev)
        next.delete(wordId)
        return next
      })
      if (onProgressUpdated) onProgressUpdated(res.user, res.result?.newlyUnlocked)
      await loadQueue()
    } catch (err) {
      setToast(err.message || 'Could not update revision status.')
    } finally {
      setBusyId(null)
    }
  }

  const toggleReveal = (id) => {
    sounds.playClick()
    setRevealedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: subCol }}>Loading your spaced-repetition revision queue...</div>
  }
  if (error) {
    return <div style={{ padding: '1.5rem', borderRadius: '14px', background: 'rgba(239,68,68,0.14)', color: '#FCA5A5' }}>{error}</div>
  }

  const summary = data?.summary || { totalTracked: 0, dueCount: 0, difficultCount: 0, masteredCount: 0, learningCount: 0 }
  const lists = {
    due: data?.due || [],
    difficult: data?.difficult || [],
    learning: data?.learning || [],
    mastered: data?.mastered || [],
    discover: data?.suggestions || []
  }
  const activeItems = lists[filter] || []

  return (
    <div style={{ color: textCol }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <RotateCcw size={20} color={accent} /> Smart Revision (Spaced Repetition)
          </h2>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: subCol }}>
            Words repeat at progressively longer intervals: 1d → 3d → 7d → 14d → 30d → 60d.
          </p>
        </div>
        <button
          type="button"
          onClick={loadQueue}
          style={{
            padding: '0.45rem 0.9rem', borderRadius: '999px', border: `1px solid ${accent}`,
            background: 'transparent', color: accent, fontWeight: 700, cursor: 'pointer', fontSize: '0.8rem'
          }}
        >
          Refresh Queue
        </button>
      </div>

      {/* Filter pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
        {[
          { id: 'due', label: `Due Today (${summary.dueCount})` },
          { id: 'difficult', label: `Difficult (${summary.difficultCount})` },
          { id: 'learning', label: `In Progress (${summary.learningCount})` },
          { id: 'mastered', label: `Mastered (${summary.masteredCount})` },
          { id: 'discover', label: `Add New Words (${lists.discover.length})` }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => { sounds.playClick(); setFilter(tab.id) }}
            style={{
              padding: '0.45rem 0.95rem', borderRadius: '999px', cursor: 'pointer', fontWeight: 700, fontSize: '0.82rem',
              border: `1.5px solid ${filter === tab.id ? accent : borderCol}`,
              background: filter === tab.id ? accent : cardBg,
              color: filter === tab.id ? '#FFF' : textCol
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {toast && (
        <div style={{ marginBottom: '1rem', padding: '0.65rem 1rem', borderRadius: '12px', background: 'rgba(16,185,129,0.16)', color: isKid ? '#065F46' : '#6EE7B7', fontWeight: 600, fontSize: '0.85rem' }}>
          {toast}
        </div>
      )}

      {activeItems.length === 0 ? (
        <div style={{ background: cardBg, border: `${isKid ? '3px' : '1px'} solid ${borderCol}`, borderRadius: '18px', padding: '2rem', textAlign: 'center' }}>
          <p style={{ margin: '0 0 0.75rem', fontWeight: 700 }}>
            {filter === 'due' ? 'All caught up! Zero words due right now.' : 'No words in this list yet.'}
          </p>
          <button
            type="button"
            onClick={() => setFilter('discover')}
            style={{ padding: '0.55rem 1.15rem', borderRadius: '999px', background: accent, color: '#FFF', border: 'none', fontWeight: 700, cursor: 'pointer' }}
          >
            Add New Words to Learn
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1rem' }}>
          {activeItems.map((item) => {
            const p = item.progress
            const revealed = revealedIds.has(item.id) || filter === 'discover' || filter === 'mastered'
            return (
              <div
                key={item.id}
                style={{
                  background: cardBg,
                  border: `${isKid ? '3px' : '1px'} solid ${p?.status === 'difficult' ? '#F59E0B' : borderCol}`,
                  borderRadius: '16px',
                  padding: '1.15rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem',
                  boxShadow: isKid ? '0 4px 0 #232946' : '0 8px 20px rgba(0,0,0,0.18)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {item.emoji && <span style={{ fontSize: '1.5rem' }}>{item.emoji}</span>}
                    <div>
                      <strong style={{ fontSize: '1.15rem' }}>{item.word}</strong>
                      <div style={{ fontSize: '0.75rem', color: subCol }}>{item.partOfSpeech || item.pos}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSpeak(item.word)}
                    style={{ background: 'transparent', border: `1px solid ${borderCol}`, borderRadius: '50%', width: '32px', height: '32px', color: accent, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    <Volume2 size={14} />
                  </button>
                </div>

                {p && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', fontSize: '0.72rem' }}>
                    <span style={{ padding: '0.18rem 0.55rem', borderRadius: '999px', background: p.status === 'mastered' ? 'rgba(16,185,129,0.2)' : p.status === 'difficult' ? 'rgba(245,158,11,0.2)' : 'rgba(99,102,241,0.2)', fontWeight: 700 }}>
                      {p.status.toUpperCase()}
                    </span>
                    <span style={{ color: subCol, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Clock size={12} /> Interval: {p.intervalDays}d
                    </span>
                    <span style={{ color: subCol }}>✓{p.correctCount} / ✗{p.incorrectCount}</span>
                  </div>
                )}

                {revealed ? (
                  <div style={{ fontSize: '0.88rem', lineHeight: 1.45, color: isKid ? '#334155' : '#E2E8F0' }}>
                    <div>{item.meaning}</div>
                    {item.examples?.[0] && (
                      <div style={{ fontStyle: 'italic', color: subCol, fontSize: '0.8rem', marginTop: '0.35rem' }}>"{item.examples[0]}"</div>
                    )}
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => toggleReveal(item.id)}
                    style={{
                      padding: '0.5rem', borderRadius: '10px', border: `1px dashed ${accent}`,
                      background: 'transparent', color: accent, fontWeight: 700, cursor: 'pointer',
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', fontSize: '0.82rem'
                    }}
                  >
                    <Eye size={14} /> Reveal Meaning & Example
                  </button>
                )}

                <div style={{ display: 'flex', gap: '0.45rem', marginTop: 'auto', flexWrap: 'wrap' }}>
                  {filter === 'discover' ? (
                    <button
                      type="button"
                      disabled={busyId === item.id}
                      onClick={() => handleAttempt(item.id, true)}
                      style={{ flex: 1, padding: '0.48rem', borderRadius: '10px', border: 'none', background: accent, color: '#FFF', fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem' }}
                    >
                      <PlusCircle size={14} /> Start Learning
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => handleAttempt(item.id, true)}
                        style={{ flex: 1, padding: '0.45rem', borderRadius: '10px', border: 'none', background: '#10B981', color: '#FFF', fontWeight: 700, fontSize: '0.76rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}
                      >
                        <CheckCircle2 size={13} /> Knew It
                      </button>
                      <button
                        type="button"
                        disabled={busyId === item.id}
                        onClick={() => handleAttempt(item.id, false, 'difficult')}
                        style={{ flex: 1, padding: '0.45rem', borderRadius: '10px', border: 'none', background: '#F59E0B', color: '#FFF', fontWeight: 700, fontSize: '0.76rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.25rem' }}
                      >
                        <Flag size={13} /> Needs Review
                      </button>
                      {p?.status !== 'mastered' && (
                        <button
                          type="button"
                          disabled={busyId === item.id}
                          onClick={() => handleAttempt(item.id, true, 'master')}
                          style={{ padding: '0.45rem 0.65rem', borderRadius: '10px', border: `1px solid #10B981`, background: 'transparent', color: isKid ? '#059669' : '#34D399', fontWeight: 700, fontSize: '0.75rem', cursor: 'pointer' }}
                          title="Mark as Mastered"
                        >
                          <Award size={14} />
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
