import React, { useState } from 'react'
import {
  Volume2,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Clock,
  MessageSquare,
  Sparkles,
  Flag,
  Award,
  XCircle
} from 'lucide-react'
import confetti from 'canvas-confetti'
import { sounds } from '../../utils/soundEffects'
import backendApi from '../../services/backendApi'

export default function WordUsageCard({
  wordData,
  persona = 'normal',
  isDaily = false,
  onProgressUpdated,
  compact = false
}) {
  const [selectedOpt, setSelectedOpt] = useState(null)
  const [saving, setSaving] = useState(false)
  const [statusMsg, setStatusMsg] = useState('')
  const [localDone, setLocalDone] = useState(Boolean(wordData?.completedToday))

  if (!wordData) return null

  const theme = persona === 'kid'
    ? {
        bg: '#FFFFFF',
        border: '#232946',
        text: '#1E293B',
        sub: '#475569',
        accent: '#FF5A5F',
        accentSoft: '#FFEAEB',
        chipBg: '#FFF3BF',
        chipText: '#92400E',
        boxBg: '#F8FAFC',
        shadow: '0 6px 0 #232946'
      }
    : persona === 'professional'
      ? {
          bg: 'rgba(15, 23, 42, 0.92)',
          border: 'rgba(6, 182, 212, 0.35)',
          text: '#F8FAFC',
          sub: '#94A3B8',
          accent: '#06B6D4',
          accentSoft: 'rgba(6, 182, 212, 0.14)',
          chipBg: 'rgba(6, 182, 212, 0.16)',
          chipText: '#67E8F9',
          boxBg: 'rgba(30, 41, 59, 0.6)',
          shadow: '0 12px 30px rgba(0, 0, 0, 0.35)'
        }
      : {
          bg: '#1E293B',
          border: 'rgba(99, 102, 241, 0.35)',
          text: '#F8FAFC',
          sub: '#CBD5E1',
          accent: '#818CF8',
          accentSoft: 'rgba(99, 102, 241, 0.18)',
          chipBg: 'rgba(129, 140, 248, 0.18)',
          chipText: '#C7D2FE',
          boxBg: 'rgba(15, 23, 42, 0.55)',
          shadow: '0 12px 28px rgba(0, 0, 0, 0.25)'
        }

  const speak = (text) => {
    sounds.playClick()
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.rate = persona === 'kid' ? 0.86 : 0.92
      window.speechSynthesis.speak(u)
    }
  }

  const handlePracticeAnswer = async (idx) => {
    if (selectedOpt !== null) return
    setSelectedOpt(idx)
    const correct = idx === (wordData.practiceExercise?.answerIndex ?? 0)
    if (correct) {
      sounds.playCheer()
      try { confetti({ particleCount: 45, spread: 60, origin: { y: 0.65 } }) } catch {}
    } else {
      sounds.playBoing()
    }

    try {
      const res = await backendApi.revision.submitAttempt(wordData.id, correct)
      setStatusMsg(correct
        ? `Correct! Saved to Smart Revision (next review in ${res.result.intervalDays}d).`
        : 'Flagged for Smart Revision so you can practice it again tomorrow!')
      if (onProgressUpdated) onProgressUpdated(res.user, res.result?.newlyUnlocked)
    } catch (err) {
      setStatusMsg(err.message || 'Sign in to save progress.')
    }
  }

  const handleAction = async (action) => {
    setSaving(true)
    sounds.playPop()
    try {
      let res
      if (isDaily && action === 'complete') {
        res = await backendApi.vocab.completeDailyWord(wordData.id)
        setLocalDone(true)
        setStatusMsg('Daily word completed! Streak & stars updated.')
      } else if (action === 'master') {
        res = await backendApi.revision.submitAttempt(wordData.id, true, 'master')
        setLocalDone(true)
        setStatusMsg('Marked as Mastered! Next review scheduled in 30 days.')
      } else {
        res = await backendApi.revision.submitAttempt(wordData.id, false, 'difficult')
        setStatusMsg('Flagged as Difficult — prioritized in Smart Revision!')
      }
      if (onProgressUpdated) onProgressUpdated(res.user, res.progress?.newlyUnlocked || res.result?.newlyUnlocked)
    } catch (err) {
      setStatusMsg(err.message || 'Please sign in to save this action.')
    } finally {
      setSaving(false)
    }
  }

  const ex = wordData.practiceExercise

  return (
    <div
      style={{
        background: theme.bg,
        border: `${persona === 'kid' ? '3px' : '1px'} solid ${theme.border}`,
        borderRadius: '20px',
        padding: compact ? '1.25rem' : '1.75rem',
        color: theme.text,
        boxShadow: theme.shadow
      }}
    >
      {/* 1. Header: Word, Pronunciation, POS, Meaning */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
        <div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.5rem' }}>
            {isDaily && (
              <span style={{ background: theme.accent, color: '#FFF', padding: '0.22rem 0.7rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                <Sparkles size={12} /> Word of the Day
              </span>
            )}
            <span style={{ background: theme.accentSoft, color: theme.accent, padding: '0.22rem 0.7rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 700 }}>
              {wordData.partOfSpeech || wordData.pos}
            </span>
            {wordData.subcategory && (
              <span style={{ background: theme.boxBg, color: theme.sub, padding: '0.22rem 0.65rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 600 }}>
                {wordData.subcategory}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {wordData.emoji && <span style={{ fontSize: '2.2rem' }}>{wordData.emoji}</span>}
            <h2 style={{ fontSize: compact ? '1.5rem' : '2rem', fontWeight: 800, margin: 0 }}>{wordData.word}</h2>
            <span style={{ color: theme.sub, fontSize: '0.95rem', fontFamily: 'monospace' }}>{wordData.phonetic}</span>
            <button
              type="button"
              onClick={() => speak(`${wordData.word}. ${wordData.meaning}`)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                padding: '0.4rem 0.8rem', borderRadius: '999px', cursor: 'pointer',
                background: theme.accentSoft, color: theme.accent, border: `1px solid ${theme.accent}`,
                fontWeight: 700, fontSize: '0.8rem'
              }}
            >
              <Volume2 size={15} /> Pronounce
            </button>
          </div>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {isDaily && (
            <button
              type="button"
              disabled={saving || localDone}
              onClick={() => handleAction('complete')}
              style={{
                padding: '0.48rem 0.95rem', borderRadius: '999px', cursor: localDone ? 'default' : 'pointer',
                background: localDone ? '#10B981' : theme.accent, color: '#FFF', border: 'none',
                fontWeight: 700, fontSize: '0.8rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem'
              }}
            >
              <CheckCircle2 size={14} /> {localDone ? 'Completed Today' : 'Complete Daily Word'}
            </button>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={() => handleAction('master')}
            style={{
              padding: '0.48rem 0.9rem', borderRadius: '999px', cursor: 'pointer',
              background: 'rgba(16, 185, 129, 0.16)', color: persona === 'kid' ? '#047857' : '#34D399',
              border: '1px solid #10B981', fontWeight: 700, fontSize: '0.78rem',
              display: 'inline-flex', alignItems: 'center', gap: '0.3rem'
            }}
          >
            <Award size={14} /> Mark Mastered
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => handleAction('difficult')}
            style={{
              padding: '0.48rem 0.9rem', borderRadius: '999px', cursor: 'pointer',
              background: 'rgba(245, 158, 11, 0.16)', color: persona === 'kid' ? '#B45309' : '#FCD34D',
              border: '1px solid #F59E0B', fontWeight: 700, fontSize: '0.78rem',
              display: 'inline-flex', alignItems: 'center', gap: '0.3rem'
            }}
          >
            <Flag size={14} /> Difficult
          </button>
        </div>
      </div>

      {/* Meaning */}
      <p style={{ fontSize: '1.05rem', lineHeight: 1.55, marginBottom: '1.15rem', fontWeight: 500 }}>
        <strong style={{ color: theme.accent }}>Meaning:</strong> {wordData.meaning}
      </p>

      {/* Synonyms & Antonyms */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
        <div style={{ background: theme.boxBg, padding: '0.85rem 1rem', borderRadius: '14px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#10B981', textTransform: 'uppercase', marginBottom: '0.45rem' }}>Synonyms</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {(wordData.synonyms || []).map((s, i) => (
              <span key={i} style={{ background: 'rgba(16,185,129,0.14)', color: persona === 'kid' ? '#065F46' : '#6EE7B7', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600 }}>
                {s}
              </span>
            ))}
          </div>
        </div>
        <div style={{ background: theme.boxBg, padding: '0.85rem 1rem', borderRadius: '14px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#EF4444', textTransform: 'uppercase', marginBottom: '0.45rem' }}>Antonyms</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
            {(wordData.antonyms || []).map((a, i) => (
              <span key={i} style={{ background: 'rgba(239,68,68,0.14)', color: persona === 'kid' ? '#991B1B' : '#FCA5A5', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 600 }}>
                {a}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Example Sentences */}
      <div style={{ background: theme.boxBg, padding: '0.95rem 1.1rem', borderRadius: '14px', marginBottom: '1rem' }}>
        <div style={{ fontSize: '0.78rem', fontWeight: 800, color: theme.accent, textTransform: 'uppercase', marginBottom: '0.45rem' }}>Example Sentences</div>
        {(wordData.examples || []).map((sent, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: i < wordData.examples.length - 1 ? '0.4rem' : 0 }}>
            <span style={{ fontStyle: 'italic', fontSize: '0.92rem', lineHeight: 1.5 }}>"{sent}"</span>
            <button type="button" onClick={() => speak(sent)} title="Hear example sentence" style={{ background: 'transparent', border: 'none', color: theme.accent, cursor: 'pointer', flexShrink: 0 }}>
              <Volume2 size={15} />
            </button>
          </div>
        ))}
      </div>

      {/* Dedicated "Where Can I Use This Word?" + When to Use */}
      <div style={{ background: theme.accentSoft, border: `1px solid ${theme.accent}`, padding: '1rem 1.15rem', borderRadius: '14px', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 800, fontSize: '0.92rem', color: theme.accent, marginBottom: '0.5rem' }}>
          <MapPin size={16} /> Where Can I Use This Word?
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '0.65rem' }}>
          {(wordData.whereToUse || []).map((loc, i) => (
            <span key={i} style={{ background: theme.chipBg, color: theme.chipText, padding: '0.28rem 0.72rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 700 }}>
              {loc}
            </span>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.45rem', fontSize: '0.86rem', color: persona === 'kid' ? '#334155' : theme.sub, lineHeight: 1.45 }}>
          <Clock size={14} style={{ marginTop: '3px', flexShrink: 0 }} />
          <span><strong>When to use:</strong> {wordData.whenToUse}</span>
        </div>
      </div>

      {/* Real-World Conversation & Common Mistakes */}
      {!compact && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.85rem', marginBottom: '1rem' }}>
          <div style={{ background: theme.boxBg, padding: '0.95rem 1.1rem', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', fontWeight: 800, color: theme.accent, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              <MessageSquare size={14} /> Real-World Conversation
            </div>
            {(wordData.realWorldConversation || []).map((turn, i) => (
              <div key={i} style={{ fontSize: '0.86rem', marginBottom: '0.35rem', lineHeight: 1.45 }}>
                <strong style={{ color: theme.accent }}>{turn.speaker}:</strong> {turn.line}
              </div>
            ))}
          </div>
          <div style={{ background: theme.boxBg, padding: '0.95rem 1.1rem', borderRadius: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem', fontWeight: 800, color: '#F59E0B', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              <AlertTriangle size={14} /> Common Mistakes
            </div>
            {(wordData.commonMistakes || []).map((m, i) => (
              <div key={i} style={{ fontSize: '0.84rem', lineHeight: 1.45 }}>
                <div style={{ color: persona === 'kid' ? '#DC2626' : '#FCA5A5' }}>✗ {m.wrong}</div>
                <div style={{ color: persona === 'kid' ? '#059669' : '#6EE7B7', fontWeight: 600 }}>✓ {m.right}</div>
                <div style={{ color: theme.sub, fontSize: '0.78rem', marginTop: '0.2rem' }}>{m.tip}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Practice Exercise */}
      {ex && (
        <div style={{ background: theme.boxBg, padding: '1rem 1.1rem', borderRadius: '14px' }}>
          <div style={{ fontSize: '0.78rem', fontWeight: 800, color: theme.accent, textTransform: 'uppercase', marginBottom: '0.4rem' }}>
            Quick Practice Exercise
          </div>
          <p style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: '0.65rem' }}>{ex.prompt}</p>
          <div style={{ display: 'grid', gap: '0.45rem' }}>
            {(ex.options || []).map((opt, idx) => {
              const isPicked = selectedOpt === idx
              const isCorrect = idx === ex.answerIndex
              let borderCol = persona === 'kid' ? '#CBD5E1' : 'rgba(255,255,255,0.14)'
              let bgCol = persona === 'kid' ? '#FFFFFF' : 'rgba(15,23,42,0.5)'
              if (selectedOpt !== null) {
                if (isCorrect) {
                  borderCol = '#10B981'
                  bgCol = 'rgba(16,185,129,0.18)'
                } else if (isPicked) {
                  borderCol = '#EF4444'
                  bgCol = 'rgba(239,68,68,0.18)'
                }
              }
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handlePracticeAnswer(idx)}
                  style={{
                    textAlign: 'left', padding: '0.6rem 0.9rem', borderRadius: '10px',
                    border: `1.5px solid ${borderCol}`, background: bgCol, color: theme.text,
                    cursor: selectedOpt === null ? 'pointer' : 'default', fontSize: '0.86rem', fontWeight: 600,
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem'
                  }}
                >
                  <span>{opt}</span>
                  {selectedOpt !== null && isCorrect && <CheckCircle2 size={16} color="#10B981" />}
                  {selectedOpt !== null && isPicked && !isCorrect && <XCircle size={16} color="#EF4444" />}
                </button>
              )
            })}
          </div>
          {selectedOpt !== null && (
            <div style={{ marginTop: '0.6rem', fontSize: '0.82rem', color: theme.sub }}>
              <strong>Explanation:</strong> {ex.explanation}
            </div>
          )}
        </div>
      )}

      {statusMsg && (
        <div style={{ marginTop: '0.75rem', padding: '0.55rem 0.85rem', borderRadius: '10px', background: 'rgba(16,185,129,0.14)', color: persona === 'kid' ? '#065F46' : '#6EE7B7', fontSize: '0.82rem', fontWeight: 600 }}>
          {statusMsg}
        </div>
      )}
    </div>
  )
}
