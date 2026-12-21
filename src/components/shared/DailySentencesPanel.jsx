import React, { useState, useEffect } from 'react'
import { Volume2, CheckCircle2, MessageSquareText } from 'lucide-react'
import backendApi from '../../services/backendApi'
import { sounds } from '../../utils/soundEffects'

export default function DailySentencesPanel({ persona = 'normal', onProgressUpdated }) {
  const [sentences, setSentences] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busyId, setBusyId] = useState(null)

  useEffect(() => {
    setLoading(true)
    backendApi.content.getSentences()
      .then((res) => setSentences(res.sentences || []))
      .catch((err) => setError(err.message || 'Could not load daily sentences.'))
      .finally(() => setLoading(false))
  }, [persona])

  const isPro = persona === 'professional'
  const cardBg = isPro ? 'rgba(15,23,42,0.9)' : '#1E293B'
  const borderCol = isPro ? 'rgba(6,182,212,0.3)' : 'rgba(99,102,241,0.3)'
  const accent = isPro ? '#06B6D4' : '#818CF8'

  const speak = (text) => {
    sounds.playClick()
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.rate = 0.92
      window.speechSynthesis.speak(u)
    }
  }

  const markPracticed = async (id) => {
    setBusyId(id)
    sounds.playPop()
    try {
      const res = await backendApi.content.completeDailyItem('daily_sentence', id)
      setSentences((prev) => prev.map((s) => (s.id === id ? { ...s, completed: true } : s)))
      if (onProgressUpdated) onProgressUpdated(res.user, res.newlyUnlocked)
    } catch (err) {
      setError(err.message || 'Could not save completion.')
    } finally {
      setBusyId(null)
    }
  }

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8' }}>Loading daily sentences...</div>
  if (error) return <div style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(239,68,68,0.14)', color: '#FCA5A5' }}>{error}</div>

  return (
    <div style={{ color: '#F8FAFC', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div>
        <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MessageSquareText size={20} color={accent} />
          {isPro ? 'Daily Professional Sentences & Workplace Expressions' : 'Daily Everyday Sentences'}
        </h2>
        <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: '#94A3B8' }}>
          {isPro
            ? 'Upgrade casual phrases into crisp, boardroom-ready communication.'
            : 'Master natural English sentences with meaning, context, and formal/informal variations.'}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))', gap: '1rem' }}>
        {sentences.map((s) => (
          <div key={s.id} style={{ background: cardBg, border: `1px solid ${s.completed ? '#10B981' : borderCol}`, borderRadius: '16px', padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 800, color: accent, background: isPro ? 'rgba(6,182,212,0.14)' : 'rgba(99,102,241,0.16)', padding: '0.22rem 0.65rem', borderRadius: '999px' }}>
                {s.category}
              </span>
              <button type="button" onClick={() => speak(isPro ? s.professional : s.sentence)} style={{ background: 'transparent', border: `1px solid ${borderCol}`, color: accent, borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                <Volume2 size={14} />
              </button>
            </div>

            {isPro ? (
              <>
                <div style={{ fontSize: '0.84rem', color: '#FCA5A5', background: 'rgba(239,68,68,0.1)', padding: '0.55rem 0.75rem', borderRadius: '10px' }}>
                  <strong>Casual:</strong> "{s.casual}"
                </div>
                <div style={{ fontSize: '0.96rem', color: '#6EE7B7', background: 'rgba(16,185,129,0.12)', padding: '0.65rem 0.85rem', borderRadius: '10px', fontWeight: 600 }}>
                  <strong>Professional:</strong> "{s.professional}"
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, lineHeight: 1.45 }}>"{s.sentence}"</div>
                <div style={{ fontSize: '0.82rem', color: '#CBD5E1', background: 'rgba(15,23,42,0.5)', padding: '0.55rem 0.75rem', borderRadius: '10px' }}>
                  <div><strong>Formal:</strong> {s.formal}</div>
                  <div style={{ marginTop: '0.3rem' }}><strong>Informal:</strong> {s.informal}</div>
                </div>
              </>
            )}

            <p style={{ margin: 0, fontSize: '0.84rem', color: '#CBD5E1' }}><strong>Meaning:</strong> {s.meaning}</p>
            <p style={{ margin: 0, fontSize: '0.8rem', color: '#94A3B8' }}><strong>Context:</strong> {s.context}</p>

            <button
              type="button"
              disabled={s.completed || busyId === s.id}
              onClick={() => markPracticed(s.id)}
              style={{
                marginTop: 'auto', padding: '0.52rem 0.9rem', borderRadius: '10px', border: 'none',
                background: s.completed ? '#10B981' : accent, color: '#FFF', fontWeight: 700, fontSize: '0.8rem',
                cursor: s.completed ? 'default' : 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem'
              }}
            >
              <CheckCircle2 size={14} /> {s.completed ? 'Practiced Today' : 'Mark as Practiced (+2 XP)'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
