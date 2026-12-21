import React, { useState, useEffect, useCallback } from 'react'
import { BarChart3, TrendingUp, Flame, Award, Target, AlertCircle, CheckCircle2, RefreshCw, Sparkles } from 'lucide-react'
import backendApi from '../../services/backendApi'

export default function ProgressIntelligencePanel({ persona = 'normal', onOpenRevision, refreshKey = 0 }) {
  const [analytics, setAnalytics] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadAnalytics = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const res = await backendApi.analytics.getOverview()
      setAnalytics(res)
    } catch (err) {
      setError(err.message || 'Could not load progress analytics.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadAnalytics()
  }, [loadAnalytics, refreshKey])

  const isKid = persona === 'kid'
  const isPro = persona === 'professional'
  const cardBg = isKid ? '#FFFFFF' : isPro ? 'rgba(15,23,42,0.92)' : '#1E293B'
  const borderCol = isKid ? '#232946' : isPro ? 'rgba(6,182,212,0.28)' : 'rgba(99,102,241,0.28)'
  const textCol = isKid ? '#1E293B' : '#F8FAFC'
  const subCol = isKid ? '#475569' : '#94A3B8'
  const accent = isKid ? '#FF5A5F' : isPro ? '#06B6D4' : '#818CF8'
  const accent2 = isKid ? '#3A86FF' : isPro ? '#10B981' : '#34D399'

  if (loading) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: subCol }}>Calculating real-time progress analytics from database...</div>
  }
  if (error || !analytics) {
    return <div style={{ padding: '1.5rem', borderRadius: '14px', background: 'rgba(239,68,68,0.14)', color: '#FCA5A5' }}>{error || 'No analytics data.'}</div>
  }

  const s = analytics.summary
  const weekly = analytics.weeklyChart || []
  const monthly = analytics.monthlyChart || []
  const maxWeeklyVal = Math.max(1, ...weekly.map((d) => Math.max(d.activities, d.words)))
  const maxMonthlyVal = Math.max(1, ...monthly.map((m) => Math.max(m.activities, m.words)))

  return (
    <div style={{ color: textCol, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart3 size={22} color={accent} /> Progress Intelligence
          </h2>
          <p style={{ margin: '0.2rem 0 0', fontSize: '0.85rem', color: subCol }}>
            Calculated live from your SQLite learning records, quiz attempts, and spaced-repetition reviews.
          </p>
        </div>
        <button
          type="button"
          onClick={loadAnalytics}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
            padding: '0.45rem 0.9rem', borderRadius: '999px', border: `1px solid ${accent}`,
            background: 'transparent', color: accent, fontWeight: 700, fontSize: '0.8rem', cursor: 'pointer'
          }}
        >
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.85rem' }}>
        {[
          { label: 'Words Learned', val: `${s.totalWordsLearned} / ${s.categoryTotalWords}`, icon: Sparkles, color: accent },
          { label: 'Words Mastered', val: s.wordsMastered, icon: Award, color: '#10B981' },
          { label: 'Quiz Accuracy', val: `${s.quizAccuracy}%`, icon: Target, color: '#3B82F6' },
          { label: 'Learning Streak', val: `${s.streak} day${s.streak === 1 ? '' : 's'}`, icon: Flame, color: '#F59E0B' },
          { label: 'Completed Activities', val: s.completedActivities, icon: CheckCircle2, color: '#A855F7' },
          { label: isKid ? 'Total Stars' : 'Total XP / Stars', val: s.stars, icon: TrendingUp, color: '#EC4899' }
        ].map((kpi, idx) => {
          const Icon = kpi.icon
          return (
            <div key={idx} style={{ background: cardBg, border: `${isKid ? '3px' : '1px'} solid ${borderCol}`, borderRadius: '16px', padding: '1rem', boxShadow: isKid ? '0 4px 0 #232946' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: kpi.color, marginBottom: '0.35rem' }}>
                <Icon size={16} />
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: subCol }}>{kpi.label}</span>
              </div>
              <div style={{ fontSize: '1.55rem', fontWeight: 800 }}>{kpi.val}</div>
            </div>
          )
        })}
      </div>

      {/* Charts Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
        {/* Weekly Learning Chart (SVG) */}
        <div style={{ background: cardBg, border: `${isKid ? '3px' : '1px'} solid ${borderCol}`, borderRadius: '18px', padding: '1.25rem' }}>
          <h3 style={{ margin: '0 0 0.25rem', fontSize: '1rem', fontWeight: 800 }}>Weekly Learning Activity</h3>
          <p style={{ margin: '0 0 1rem', fontSize: '0.78rem', color: subCol }}>Last 7 days: Words reviewed & activities completed</p>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', height: '160px', gap: '0.5rem', paddingTop: '1rem' }}>
            {weekly.map((d) => {
              const wordH = Math.round((d.words / maxWeeklyVal) * 115)
              const actH = Math.round((d.activities / maxWeeklyVal) * 115)
              return (
                <div key={d.date} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }} title={`${d.date}: ${d.words} words, ${d.activities} activities, ${d.accuracy}% avg`}>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '125px' }}>
                    <div style={{ width: '12px', height: `${Math.max(4, wordH)}px`, borderRadius: '6px 6px 2px 2px', background: accent, transition: 'height 0.3s' }} />
                    <div style={{ width: '12px', height: `${Math.max(4, actH)}px`, borderRadius: '6px 6px 2px 2px', background: accent2, transition: 'height 0.3s' }} />
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: subCol }}>{d.label}</span>
                </div>
              )
            })}
          </div>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '0.75rem', fontSize: '0.75rem', color: subCol }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><span style={{ width: 10, height: 10, borderRadius: 2, background: accent }} /> Words Reviewed</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}><span style={{ width: 10, height: 10, borderRadius: 2, background: accent2 }} /> Activities Completed</span>
          </div>
        </div>

        {/* Monthly Learning Overview (4 Weeks) */}
        <div style={{ background: cardBg, border: `${isKid ? '3px' : '1px'} solid ${borderCol}`, borderRadius: '18px', padding: '1.25rem' }}>
          <h3 style={{ margin: '0 0 0.25rem', fontSize: '1rem', fontWeight: 800 }}>Monthly Overview (Improvement Over Time)</h3>
          <p style={{ margin: '0 0 1rem', fontSize: '0.78rem', color: subCol }}>4-week activity volume & quiz accuracy trend</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {monthly.map((m) => (
              <div key={m.weekLabel}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                  <strong>{m.weekLabel}</strong>
                  <span style={{ color: subCol }}>{m.words} words • {m.activities} activities • {m.accuracy}% acc</span>
                </div>
                <div style={{ height: '10px', borderRadius: '999px', background: isKid ? '#E2E8F0' : 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${Math.max(4, Math.round(((m.words + m.activities) / (maxMonthlyVal * 2)) * 100))}%`, background: `linear-gradient(90deg, ${accent}, ${accent2})`, borderRadius: '999px' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weak Areas + Recommendations */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
        <div style={{ background: cardBg, border: `${isKid ? '3px' : '1px'} solid ${borderCol}`, borderRadius: '18px', padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <AlertCircle size={17} color="#F59E0B" /> Weak Vocabulary Areas
            </h3>
            {onOpenRevision && (
              <button type="button" onClick={onOpenRevision} style={{ background: 'transparent', border: 'none', color: accent, fontWeight: 700, fontSize: '0.78rem', cursor: 'pointer' }}>
                Revise Now →
              </button>
            )}
          </div>
          {(analytics.weakWords || []).length === 0 ? (
            <p style={{ color: subCol, fontSize: '0.86rem', margin: 0 }}>No difficult words flagged yet. Keep practicing!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {analytics.weakWords.map((w) => (
                <div key={w.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.5rem 0.75rem', borderRadius: '10px', background: isKid ? '#FFFBEB' : 'rgba(245,158,11,0.1)' }}>
                  <div>
                    <strong>{w.word}</strong>
                    <div style={{ fontSize: '0.72rem', color: subCol }}>{w.subcategory}</div>
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#F59E0B' }}>✗ {w.incorrectCount} misses</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ background: cardBg, border: `${isKid ? '3px' : '1px'} solid ${borderCol}`, borderRadius: '18px', padding: '1.25rem' }}>
          <h3 style={{ margin: '0 0 0.75rem', fontSize: '1rem', fontWeight: 800 }}>Revision Recommendations</h3>
          <ul style={{ margin: 0, paddingLeft: '1.15rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.86rem', lineHeight: 1.5, color: subCol }}>
            {(analytics.recommendations || []).map((rec, i) => (
              <li key={i} style={{ color: textCol }}>{rec}</li>
            ))}
          </ul>
          <h4 style={{ margin: '1rem 0 0.5rem', fontSize: '0.85rem', fontWeight: 800, color: subCol }}>Recent Activity Log</h4>
          {(analytics.recentActivities || []).length === 0 ? (
            <p style={{ fontSize: '0.8rem', color: subCol, margin: 0 }}>No completed activities yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              {analytics.recentActivities.slice(0, 5).map((a) => (
                <div key={a.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: subCol }}>
                  <span>{a.topic}</span>
                  <strong style={{ color: a.accuracy >= 80 ? '#10B981' : '#F59E0B' }}>{a.score}/{a.max_score} ({a.accuracy}%)</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Achievements Grid */}
      <div style={{ background: cardBg, border: `${isKid ? '3px' : '1px'} solid ${borderCol}`, borderRadius: '18px', padding: '1.25rem' }}>
        <h3 style={{ margin: '0 0 0.85rem', fontSize: '1rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <Award size={18} color="#F59E0B" /> Earned Badges & Milestones
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(145px, 1fr))', gap: '0.7rem' }}>
          {(analytics.achievements || []).map((b) => (
            <div
              key={b.badgeId}
              style={{
                padding: '0.75rem', borderRadius: '12px', textAlign: 'center',
                border: `1.5px solid ${b.unlocked ? '#10B981' : borderCol}`,
                background: b.unlocked ? 'rgba(16,185,129,0.1)' : 'transparent',
                opacity: b.unlocked ? 1 : 0.45
              }}
            >
              <div style={{ fontSize: '1.7rem', marginBottom: '0.25rem' }}>{b.emoji}</div>
              <div style={{ fontWeight: 800, fontSize: '0.8rem' }}>{b.title}</div>
              <div style={{ fontSize: '0.7rem', color: subCol }}>{b.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
