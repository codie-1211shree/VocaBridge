import React, { useState, useEffect, useCallback } from 'react'
import { MessageSquare, ArrowLeft, CheckCircle2, RotateCcw, Award } from 'lucide-react'
import confetti from 'canvas-confetti'
import backendApi from '../../services/backendApi'
import { sounds } from '../../utils/soundEffects'

export default function ConversationPractice({ persona = 'normal', onProgressUpdated }) {
  const [conversations, setConversations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeConv, setActiveConv] = useState(null)
  const [stepIdx, setStepIdx] = useState(0)
  const [pickedOptIdx, setPickedOptIdx] = useState(null)
  const [totalScore, setTotalScore] = useState(0)
  const [done, setDone] = useState(false)
  const [saveMsg, setSaveMsg] = useState('')

  const loadConversations = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await backendApi.content.getConversations()
      setConversations(res.conversations || [])
    } catch (err) {
      setError(err.message || 'Could not load conversations.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadConversations()
  }, [loadConversations, persona])

  const isPro = persona === 'professional'
  const cardBg = isPro ? 'rgba(15,23,42,0.9)' : '#1E293B'
  const borderCol = isPro ? 'rgba(6,182,212,0.32)' : 'rgba(99,102,241,0.32)'
  const accent = isPro ? '#06B6D4' : '#818CF8'

  const startConversation = (conv) => {
    sounds.playPop()
    setActiveConv(conv)
    setStepIdx(0)
    setPickedOptIdx(null)
    setTotalScore(0)
    setDone(false)
    setSaveMsg('')
  }

  const handleChooseOption = async (optIdx) => {
    if (pickedOptIdx !== null || !activeConv) return
    const step = activeConv.steps[stepIdx]
    const opt = step.options[optIdx]
    setPickedOptIdx(optIdx)
    const nextScore = totalScore + (opt.score || 0)
    setTotalScore(nextScore)

    if (opt.score >= 8) sounds.playCheer()
    else sounds.playBoing()

    if (stepIdx === activeConv.steps.length - 1) {
      const maxScore = activeConv.steps.length * 10
      try {
        const res = await backendApi.activities.saveAttempt({
          activityType: isPro ? 'pro_conversation' : 'conversation',
          activityId: activeConv.id,
          topic: activeConv.topic,
          score: nextScore,
          maxScore,
          starsAwarded: Math.max(2, Math.round(nextScore / 8))
        })
        setSaveMsg(`Saved! Score: ${nextScore}/${maxScore} (${res.accuracy}%) • +${res.starsAwarded} XP`)
        if (res.accuracy >= 70) {
          try { confetti({ particleCount: 55, spread: 65, origin: { y: 0.65 } }) } catch {}
        }
        if (onProgressUpdated) onProgressUpdated(res.user, res.newlyUnlocked)
        loadConversations()
      } catch (err) {
        setSaveMsg(err.message || 'Finished!')
      }
    }
  }

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8' }}>Loading interactive conversations...</div>
  if (error) return <div style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(239,68,68,0.14)', color: '#FCA5A5' }}>{error}</div>

  if (activeConv) {
    const step = activeConv.steps[stepIdx]
    const maxScore = activeConv.steps.length * 10
    const chosenOpt = pickedOptIdx !== null ? step.options[pickedOptIdx] : null

    return (
      <div style={{ color: '#F8FAFC' }}>
        <button
          type="button"
          onClick={() => setActiveConv(null)}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.45rem 0.9rem', borderRadius: '999px', border: `1px solid ${borderCol}`, background: 'transparent', color: accent, fontWeight: 700, cursor: 'pointer', marginBottom: '1rem' }}
        >
          <ArrowLeft size={15} /> Back to All Topics
        </button>

        <div style={{ background: cardBg, border: `1px solid ${borderCol}`, borderRadius: '20px', padding: '1.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.4rem' }}>{activeConv.icon} {activeConv.topic}</h2>
            <span style={{ fontWeight: 700, color: accent, fontSize: '0.88rem' }}>
              Score: {totalScore} / {maxScore} • Turn {Math.min(stepIdx + 1, activeConv.steps.length)}/{activeConv.steps.length}
            </span>
          </div>

          {done ? (
            <div style={{ textAlign: 'center', padding: '1.5rem' }}>
              <Award size={48} color="#10B981" style={{ marginBottom: '0.5rem' }} />
              <h3 style={{ margin: '0 0 0.4rem', fontSize: '1.45rem' }}>Conversation Complete!</h3>
              <p style={{ color: '#6EE7B7', fontWeight: 700, marginBottom: '1rem' }}>{saveMsg}</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <button type="button" onClick={() => startConversation(activeConv)} style={{ padding: '0.65rem 1.25rem', borderRadius: '999px', border: 'none', background: accent, color: '#FFF', fontWeight: 700, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <RotateCcw size={15} /> Retry Scenario
                </button>
                <button type="button" onClick={() => setActiveConv(null)} style={{ padding: '0.65rem 1.25rem', borderRadius: '999px', border: `1px solid ${borderCol}`, background: 'transparent', color: '#F8FAFC', fontWeight: 700, cursor: 'pointer' }}>
                  Choose Another Topic
                </button>
              </div>
            </div>
          ) : (
            <>
              <div style={{ background: 'rgba(15,23,42,0.7)', borderLeft: `4px solid ${accent}`, padding: '1rem 1.25rem', borderRadius: '12px', marginBottom: '1.25rem' }}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: accent, marginBottom: '0.3rem', textTransform: 'uppercase' }}>{step.speaker}</div>
                <div style={{ fontSize: '1.08rem', lineHeight: 1.5 }}>"{step.line}"</div>
              </div>

              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#94A3B8', marginBottom: '0.6rem' }}>Choose the best response:</div>
              <div style={{ display: 'grid', gap: '0.65rem' }}>
                {step.options.map((opt, idx) => {
                  const picked = pickedOptIdx === idx
                  let border = borderCol
                  let bg = 'rgba(30,41,59,0.65)'
                  if (pickedOptIdx !== null) {
                    if (opt.score >= 8) { border = '#10B981'; bg = 'rgba(16,185,129,0.16)' }
                    else if (picked) { border = '#EF4444'; bg = 'rgba(239,68,68,0.16)' }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleChooseOption(idx)}
                      style={{
                        textAlign: 'left', padding: '0.9rem 1.1rem', borderRadius: '12px',
                        border: `1.5px solid ${border}`, background: bg, color: '#F8FAFC',
                        fontSize: '0.94rem', fontWeight: 600, cursor: pickedOptIdx === null ? 'pointer' : 'default',
                        lineHeight: 1.45
                      }}
                    >
                      {opt.text}
                    </button>
                  )
                })}
              </div>

              {chosenOpt && (
                <div style={{ marginTop: '1rem', padding: '0.9rem 1.1rem', borderRadius: '12px', background: chosenOpt.score >= 8 ? 'rgba(16,185,129,0.14)' : 'rgba(245,158,11,0.14)', border: `1px solid ${chosenOpt.score >= 8 ? '#10B981' : '#F59E0B'}` }}>
                  <div style={{ fontWeight: 800, marginBottom: '0.25rem' }}>
                    {chosenOpt.score >= 8 ? '✅ Excellent Choice (+10)' : chosenOpt.score >= 4 ? `💡 Partial Fit (+${chosenOpt.score})` : `⚠️ Needs Improvement (+${chosenOpt.score})`}
                  </div>
                  <div style={{ fontSize: '0.88rem', color: '#E2E8F0' }}>{chosenOpt.feedback}</div>
                  <div style={{ marginTop: '0.85rem', textAlign: 'right' }}>
                    <button
                      type="button"
                      onClick={() => {
                        if (stepIdx < activeConv.steps.length - 1) {
                          setStepIdx((i) => i + 1)
                          setPickedOptIdx(null)
                        } else {
                          setDone(true)
                        }
                      }}
                      style={{ padding: '0.6rem 1.2rem', borderRadius: '999px', border: 'none', background: '#10B981', color: '#FFF', fontWeight: 700, cursor: 'pointer' }}
                    >
                      {stepIdx < activeConv.steps.length - 1 ? 'Next Turn →' : 'See Final Score'}
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    )
  }

  return (
    <div style={{ color: '#F8FAFC', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div>
        <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MessageSquare size={20} color={accent} />
          {isPro ? 'Executive Conversation Scenarios (6 Topics)' : 'Real-Life Conversation Practice (8 Topics)'}
        </h2>
        <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: '#94A3B8' }}>
          Choose responses in realistic dialogues, receive instant coaching feedback, and save your scores.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1rem' }}>
        {conversations.map((c) => (
          <div
            key={c.id}
            onClick={() => startConversation(c)}
            style={{
              background: cardBg, border: `1px solid ${c.completed ? '#10B981' : borderCol}`,
              borderRadius: '16px', padding: '1.25rem', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '0.55rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '2rem' }}>{c.icon}</span>
              {c.completed && (
                <span style={{ background: 'rgba(16,185,129,0.2)', color: '#6EE7B7', padding: '0.2rem 0.6rem', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <CheckCircle2 size={12} /> Best: {Math.round(c.bestAccuracy)}%
                </span>
              )}
            </div>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{c.topic}</h3>
            <span style={{ fontSize: '0.74rem', fontWeight: 700, color: accent }}>{c.level}</span>
            <p style={{ margin: 0, fontSize: '0.84rem', color: '#94A3B8', lineHeight: 1.45 }}>{c.description}</p>
            <button type="button" style={{ marginTop: 'auto', padding: '0.5rem 0.9rem', borderRadius: '10px', border: 'none', background: accent, color: '#FFF', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer' }}>
              Start Scenario →
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
