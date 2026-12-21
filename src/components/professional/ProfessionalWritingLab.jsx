import React, { useState, useEffect } from 'react'
import { FileText, CheckCircle2, XCircle, Sparkles, ArrowRight } from 'lucide-react'
import backendApi from '../../services/backendApi'
import { sounds } from '../../utils/soundEffects'

export default function ProfessionalWritingLab({ onProgressUpdated }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [tab, setTab] = useState('email') // 'email' | 'compare' | 'improve' | 'vocab'
  const [selectedEmailIdx, setSelectedEmailIdx] = useState(0)
  const [draft, setDraft] = useState('')
  const [evaluation, setEvaluation] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [siAnswers, setSiAnswers] = useState({})
  const [vrAnswers, setVrAnswers] = useState({})

  const loadLab = () => {
    setLoading(true)
    backendApi.content.getWriting()
      .then((res) => setData(res))
      .catch((err) => setError(err.message || 'Could not load writing lab.'))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    loadLab()
  }, [])

  const handleEvaluate = async (e) => {
    e.preventDefault()
    setError('')
    setEvaluation(null)
    const ex = data.emailExercises[selectedEmailIdx]
    if (!draft.trim() || draft.trim().length < 15) {
      setError('Please write a short email draft (at least 15 characters) before evaluating.')
      return
    }
    setSubmitting(true)
    try {
      const res = await backendApi.content.evaluateWriting(ex.id, draft)
      setEvaluation(res.evaluation)
      sounds.playCheer()
      if (onProgressUpdated) onProgressUpdated(res.user, res.newlyUnlocked)
      loadLab()
    } catch (err) {
      setError(err.message || 'Evaluation failed.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleVocabOrImprove = async (type, id, pickedIdx, correctIdx) => {
    const setter = type === 'si' ? setSiAnswers : setVrAnswers
    setter((prev) => ({ ...prev, [id]: pickedIdx }))
    const ok = pickedIdx === correctIdx
    if (ok) sounds.playCheer()
    else sounds.playBoing()
    try {
      const res = await backendApi.activities.saveAttempt({
        activityType: type === 'si' ? 'sentence_improvement' : 'vocab_replacement',
        activityId: id,
        topic: type === 'si' ? 'Sentence Improvement' : 'Vocabulary Replacement',
        score: ok ? 1 : 0,
        maxScore: 1,
        starsAwarded: ok ? 2 : 0
      })
      if (onProgressUpdated) onProgressUpdated(res.user, res.newlyUnlocked)
    } catch {}
  }

  if (loading || !data) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: '#94A3B8' }}>Loading Executive Writing Lab...</div>
  }

  const activeEx = data.emailExercises[selectedEmailIdx]

  return (
    <div style={{ color: '#F8FAFC', display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
      <div>
        <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <FileText size={20} color="#06B6D4" /> Professional Writing Lab
        </h2>
        <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', color: '#94A3B8' }}>
          Draft executive emails with automated rubric feedback, compare formal vs informal tone, and upgrade phrasing.
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
        {[
          { id: 'email', label: '✉️ Email Writing & Feedback' },
          { id: 'compare', label: '⚖️ Formal vs Informal' },
          { id: 'improve', label: '✨ Sentence Improvement' },
          { id: 'vocab', label: '🔄 Vocabulary Replacement' }
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => { sounds.playClick(); setTab(t.id) }}
            style={{
              padding: '0.52rem 1rem', borderRadius: '999px', fontWeight: 700, fontSize: '0.82rem', cursor: 'pointer',
              border: `1px solid ${tab === t.id ? '#06B6D4' : 'rgba(6,182,212,0.28)'}`,
              background: tab === t.id ? '#06B6D4' : 'rgba(15,23,42,0.8)',
              color: tab === t.id ? '#0A0E17' : '#E2E8F0'
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {error && <div style={{ padding: '0.75rem 1rem', borderRadius: '12px', background: 'rgba(239,68,68,0.15)', color: '#FCA5A5', fontSize: '0.86rem' }}>{error}</div>}

      {/* EMAIL WRITING */}
      {tab === 'email' && (
        <div style={{ background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(6,182,212,0.3)', borderRadius: '18px', padding: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
            {data.emailExercises.map((ex, i) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => { setSelectedEmailIdx(i); setEvaluation(null); setDraft('') }}
                style={{
                  padding: '0.42rem 0.9rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer',
                  border: `1px solid ${i === selectedEmailIdx ? '#06B6D4' : 'rgba(255,255,255,0.12)'}`,
                  background: i === selectedEmailIdx ? 'rgba(6,182,212,0.2)' : 'transparent', color: '#E2E8F0'
                }}
              >
                {ex.title}
              </button>
            ))}
          </div>

          <p style={{ color: '#CBD5E1', fontSize: '0.94rem', lineHeight: 1.5, marginBottom: '0.85rem' }}>
            <strong>Scenario:</strong> {activeEx.scenario}
          </p>

          <form onSubmit={handleEvaluate}>
            <textarea
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              rows={7}
              placeholder="Write your executive email draft here (include greeting, clear context, impact, next steps, and sign-off)..."
              style={{ width: '100%', padding: '1rem', borderRadius: '12px', border: '1px solid rgba(6,182,212,0.3)', background: '#0B1222', color: '#F8FAFC', fontSize: '0.92rem', lineHeight: 1.5, resize: 'vertical' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>
                Words: {draft.trim() ? draft.trim().split(/\s+/).length : 0}
              </span>
              <button
                type="submit"
                disabled={submitting}
                style={{ padding: '0.65rem 1.4rem', borderRadius: '999px', border: 'none', background: '#06B6D4', color: '#0A0E17', fontWeight: 800, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <Sparkles size={15} /> {submitting ? 'Evaluating...' : 'Evaluate & Save Draft'}
              </button>
            </div>
          </form>

          {evaluation && (
            <div style={{ marginTop: '1.25rem', padding: '1.25rem', borderRadius: '14px', background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <strong style={{ fontSize: '1.25rem', color: '#67E8F9' }}>Score: {evaluation.score} / 100</strong>
                <span style={{ padding: '0.25rem 0.75rem', borderRadius: '999px', background: evaluation.score >= 85 ? '#10B981' : '#F59E0B', color: '#0A0E17', fontWeight: 800, fontSize: '0.78rem' }}>
                  {evaluation.grade}
                </span>
              </div>
              <ul style={{ margin: '0 0 1rem', paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.86rem' }}>
                {evaluation.feedback.map((f, i) => (
                  <li key={i} style={{ color: f.type === 'strength' ? '#6EE7B7' : '#FCD34D' }}>{f.text}</li>
                ))}
              </ul>
              <details>
                <summary style={{ cursor: 'pointer', fontWeight: 700, color: '#67E8F9', fontSize: '0.85rem' }}>View Model Executive Email</summary>
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: '0.84rem', color: '#CBD5E1', background: '#0B1222', padding: '0.85rem', borderRadius: '10px', marginTop: '0.5rem' }}>
                  {evaluation.sampleStrong}
                </pre>
              </details>
            </div>
          )}

          {data.submissions?.length > 0 && (
            <div style={{ marginTop: '1.25rem' }}>
              <h4 style={{ margin: '0 0 0.5rem', fontSize: '0.86rem', color: '#94A3B8' }}>Recent Saved Submissions</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {data.submissions.slice(0, 4).map((sub) => (
                  <div key={sub.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', padding: '0.45rem 0.75rem', borderRadius: '8px', background: 'rgba(255,255,255,0.04)' }}>
                    <span>{sub.title}</span>
                    <strong style={{ color: sub.score >= 80 ? '#34D399' : '#FCD34D' }}>{sub.score}/100 ({sub.grade})</strong>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* FORMAL VS INFORMAL COMPARISON */}
      {tab === 'compare' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {data.comparisons.map((cmp) => (
            <div key={cmp.id} style={{ background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(6,182,212,0.28)', borderRadius: '18px', padding: '1.4rem' }}>
              <h3 style={{ margin: '0 0 0.85rem', color: '#67E8F9' }}>{cmp.title}</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '0.9rem' }}>
                <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.35)', padding: '1rem', borderRadius: '12px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#FCA5A5', marginBottom: '0.4rem' }}>✗ INFORMAL / WEAK</div>
                  <p style={{ margin: 0, fontSize: '0.88rem', lineHeight: 1.5 }}>{cmp.informal}</p>
                </div>
                <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.35)', padding: '1rem', borderRadius: '12px' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#6EE7B7', marginBottom: '0.4rem' }}>✓ FORMAL / EXECUTIVE</div>
                  <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: '0.85rem', lineHeight: 1.5 }}>{cmp.formal}</pre>
                </div>
              </div>
              <ul style={{ margin: '0.85rem 0 0', paddingLeft: '1.2rem', fontSize: '0.82rem', color: '#CBD5E1' }}>
                {cmp.keyTakeaways.map((k, i) => <li key={i}>{k}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* SENTENCE IMPROVEMENT */}
      {tab === 'improve' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {data.sentenceImprovements.map((si) => {
            const picked = siAnswers[si.id]
            const answered = picked !== undefined
            return (
              <div key={si.id} style={{ background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(6,182,212,0.28)', borderRadius: '16px', padding: '1.25rem' }}>
                <div style={{ fontSize: '0.82rem', color: '#FCA5A5', marginBottom: '0.5rem' }}>
                  <strong>Upgrade this casual line:</strong> "{si.casual}"
                </div>
                <div style={{ display: 'grid', gap: '0.5rem' }}>
                  {si.options.map((opt, idx) => {
                    const isRight = idx === si.answerIndex
                    const isSel = picked === idx
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() => handleVocabOrImprove('si', si.id, idx, si.answerIndex)}
                        style={{
                          textAlign: 'left', padding: '0.75rem 1rem', borderRadius: '10px', cursor: answered ? 'default' : 'pointer',
                          border: `1.5px solid ${answered ? (isRight ? '#10B981' : isSel ? '#EF4444' : 'rgba(255,255,255,0.08)') : 'rgba(255,255,255,0.14)'}`,
                          background: answered ? (isRight ? 'rgba(16,185,129,0.18)' : isSel ? 'rgba(239,68,68,0.18)' : 'transparent') : 'rgba(30,41,59,0.6)',
                          color: '#F8FAFC', fontSize: '0.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                        }}
                      >
                        <span>{opt}</span>
                        {answered && isRight && <CheckCircle2 size={16} color="#10B981" />}
                        {answered && isSel && !isRight && <XCircle size={16} color="#EF4444" />}
                      </button>
                    )
                  })}
                </div>
                {answered && <p style={{ margin: '0.6rem 0 0', fontSize: '0.82rem', color: '#67E8F9' }}>{si.explanation}</p>}
              </div>
            )
          })}
        </div>
      )}

      {/* VOCABULARY REPLACEMENT */}
      {tab === 'vocab' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1rem' }}>
          {data.vocabReplacements.map((vr) => {
            const picked = vrAnswers[vr.id]
            const answered = picked !== undefined
            return (
              <div key={vr.id} style={{ background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(6,182,212,0.28)', borderRadius: '16px', padding: '1.15rem' }}>
                <div style={{ fontSize: '0.8rem', color: '#94A3B8', marginBottom: '0.3rem' }}>Replace weak phrase:</div>
                <div style={{ fontSize: '1.08rem', fontWeight: 800, color: '#FCA5A5', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  "{vr.weak}" <ArrowRight size={15} color="#06B6D4" /> ?
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {vr.options.map((opt, idx) => {
                    const isRight = idx === vr.answerIndex
                    const isSel = picked === idx
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() => handleVocabOrImprove('vr', vr.id, idx, vr.answerIndex)}
                        style={{
                          padding: '0.45rem 0.9rem', borderRadius: '999px', fontWeight: 700, fontSize: '0.82rem', cursor: answered ? 'default' : 'pointer',
                          border: `1.5px solid ${answered ? (isRight ? '#10B981' : isSel ? '#EF4444' : 'rgba(255,255,255,0.1)') : 'rgba(6,182,212,0.35)'}`,
                          background: answered ? (isRight ? '#10B981' : isSel ? '#EF4444' : 'transparent') : 'rgba(6,182,212,0.12)',
                          color: answered && isRight ? '#0A0E17' : '#F8FAFC'
                        }}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
                {answered && (
                  <p style={{ margin: '0.65rem 0 0', fontSize: '0.8rem', color: '#6EE7B7', fontStyle: 'italic' }}>
                    "{vr.example}"
                  </p>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
