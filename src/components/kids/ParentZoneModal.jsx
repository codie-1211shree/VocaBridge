import React, { useState, useEffect } from 'react'
import { sounds } from '../../utils/soundEffects'
import backendApi from '../../services/backendApi'
import { Shield, X, Award, Clock, Heart, LogOut, CheckCircle2 } from 'lucide-react'

export default function ParentZoneModal({ profile, onClose, onResetProfile, onReturnToLanding }) {
  const [unlocked, setUnlocked] = useState(false)
  const [pinAnswer, setPinAnswer] = useState('')
  const [pinError, setPinError] = useState(false)
  const [stats, setStats] = useState(null)

  useEffect(() => {
    if (unlocked) {
      backendApi.analytics.getOverview().then((res) => setStats(res)).catch(() => {})
    }
  }, [unlocked])

  // Simple math challenge: 8 + 6 = 14
  const handleCheckPin = (e) => {
    e.preventDefault()
    if (pinAnswer.trim() === '14') {
      sounds.playClick()
      setUnlocked(true)
      setPinError(false)
    } else {
      sounds.playBoing()
      setPinError(true)
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content-box parent-modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="parent-header-row">
          <div className="parent-title-group">
            <span style={{ fontSize: '1.8rem' }}>🛡️</span>
            <div>
              <h2 className="parent-title">Parent's Corner & Settings</h2>
              <p className="parent-sub">Learning insights and kid safety controls</p>
            </div>
          </div>
          <button type="button" onClick={() => { sounds.playClick(); onClose(); }} className="btn-close-modal">
            <X size={24} />
          </button>
        </div>

        {!unlocked ? (
          /* Parent Gate Security Check */
          <div className="parent-gate-card">
            <div className="gate-icon-circle">
              <Shield size={36} color="#3A86FF" />
            </div>
            <h3 className="gate-title">Grown-Ups Only Area</h3>
            <p className="gate-sub">To enter the Parent Zone, please solve this simple question:</p>
            <form onSubmit={handleCheckPin} className="gate-form">
              <div className="gate-math-label">8 + 6 = ?</div>
              <input
                type="number"
                value={pinAnswer}
                onChange={(e) => setPinAnswer(e.target.value)}
                placeholder="Answer"
                className="gate-pin-input"
                autoFocus
              />
              <button type="submit" className="btn-bubble btn-bubble-blue btn-unlock-gate">
                Enter Zone
              </button>
            </form>
            {pinError && <p className="gate-error-text">Oops! Try calculating again (8 + 6).</p>}
          </div>
        ) : (
          /* Unlocked Parent Dashboard */
          <div className="parent-unlocked-body">
            <div className="kid-summary-card">
              <div className="kid-summary-avatar">
                <span style={{ fontSize: '3rem' }}>👦</span>
              </div>
              <div className="kid-summary-details">
                <h3 className="kid-summary-name">{profile?.name || 'Explorer'}</h3>
                <p className="kid-summary-age">
                  Age: <strong>{profile?.age} years old</strong> • Stage: <strong>{profile?.age <= 5 ? 'Little Cubs' : profile?.age <= 8 ? 'Curious Explorers' : 'Master Navigators'}</strong>
                </p>
                <div className="profile-goals-tags">
                  {profile?.goals?.map((g) => (
                    <span key={g} className="goal-mini-tag">
                      ✓ {g.toUpperCase()}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Live DB Metrics */}
            <div className="parent-metrics-grid">
              <div className="metric-box">
                <span className="metric-icon">⭐</span>
                <span className="metric-val">{stats?.summary?.stars ?? profile?.stars ?? 0}</span>
                <span className="metric-label">Stars Collected</span>
              </div>
              <div className="metric-box">
                <span className="metric-icon">📖</span>
                <span className="metric-val">{stats?.summary?.totalWordsLearned ?? 0}</span>
                <span className="metric-label">Words Learned</span>
              </div>
              <div className="metric-box">
                <span className="metric-icon">🎯</span>
                <span className="metric-val">{stats?.summary?.quizAccuracy ?? 0}%</span>
                <span className="metric-label">Quiz Accuracy</span>
              </div>
              <div className="metric-box">
                <span className="metric-icon">🔥</span>
                <span className="metric-val">{stats?.summary?.streak ?? profile?.streak ?? 1} Day</span>
                <span className="metric-label">Learning Streak</span>
              </div>
            </div>

            {/* Educational Recommendations */}
            <div className="parent-tips-card">
              <h4 className="tips-title">💡 Learning Recommendation for Age {profile?.age}</h4>
              <ul className="tips-list">
                <li>
                  <strong>Positive Reinforcement:</strong> Celebrate small wins and streaks to build daily curiosity.
                </li>
                <li>
                  <strong>Safe Screen Time:</strong> Recommended 20-30 minutes per session with our offline interactive activities.
                </li>
                <li>
                  <strong>Age-Switching:</strong> You can toggle age modes anytime at the top bar to adjust difficulty!
                </li>
              </ul>
            </div>

            {/* Switch / Reset profile & Landing Page */}
            <div className="parent-actions-footer" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {onReturnToLanding && (
                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick()
                    onClose()
                    onReturnToLanding()
                  }}
                  className="btn-bubble btn-bubble-blue btn-switch-profile"
                  style={{ flex: 1 }}
                >
                  🏠 Return to Landing Page
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  sounds.playClick()
                  onResetProfile()
                }}
                className="btn-bubble btn-bubble-coral btn-switch-profile"
                style={{ flex: 1 }}
              >
                <LogOut size={18} /> Switch / Change Profile
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .parent-modal-content {
          padding: 24px;
          max-width: 600px;
        }

        .parent-header-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .parent-title-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .parent-title {
          font-size: 1.5rem;
          font-weight: 800;
          color: #232946;
        }

        .parent-sub {
          font-size: 0.9rem;
          color: var(--text-medium);
          font-weight: 600;
        }

        .parent-gate-card {
          text-align: center;
          padding: 28px 16px;
        }

        .gate-icon-circle {
          width: 68px;
          height: 68px;
          border-radius: 50%;
          background: #EBF3FF;
          border: 3px solid #232946;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px auto;
          box-shadow: 0 4px 0 #232946;
        }

        .gate-title {
          font-family: var(--font-bubble);
          font-size: 1.4rem;
          font-weight: 800;
          color: #232946;
          margin-bottom: 6px;
        }

        .gate-sub {
          font-size: 0.95rem;
          color: var(--text-medium);
          margin-bottom: 18px;
          font-weight: 600;
        }

        .gate-form {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .gate-math-label {
          font-family: var(--font-bubble);
          font-size: 1.4rem;
          font-weight: 800;
          color: #232946;
        }

        .gate-pin-input {
          width: 90px;
          padding: 10px 14px;
          border: 3px solid #232946;
          border-radius: var(--radius-sm);
          font-family: var(--font-bubble);
          font-size: 1.3rem;
          font-weight: 800;
          text-align: center;
          outline: none;
        }

        .btn-unlock-gate {
          padding: 10px 20px;
          font-size: 1rem;
        }

        .gate-error-text {
          color: #C92A2A;
          font-weight: 700;
          font-size: 0.9rem;
          margin-top: 12px;
        }

        .kid-summary-card {
          background: #F8FAFC;
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 18px;
        }

        .kid-summary-name {
          font-family: var(--font-bubble);
          font-size: 1.3rem;
          font-weight: 800;
          color: #232946;
        }

        .kid-summary-age {
          font-size: 0.9rem;
          color: var(--text-medium);
          margin-bottom: 6px;
        }

        .profile-goals-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }

        .goal-mini-tag {
          background: #EBF3FF;
          border: 1.5px solid #232946;
          border-radius: var(--radius-pill);
          padding: 2px 8px;
          font-size: 0.75rem;
          font-weight: 700;
          color: #1971C2;
        }

        .parent-metrics-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 18px;
        }

        @media (max-width: 480px) {
          .parent-metrics-grid {
            grid-template-columns: 1fr;
          }
        }

        .metric-box {
          background: #FFF;
          border: 2px solid #232946;
          border-radius: var(--radius-md);
          padding: 12px;
          text-align: center;
          box-shadow: 0 3px 0 #232946;
        }

        .metric-icon {
          font-size: 1.8rem;
          display: block;
          margin-bottom: 4px;
        }

        .metric-val {
          font-family: var(--font-bubble);
          font-size: 1.25rem;
          font-weight: 800;
          color: #232946;
          display: block;
        }

        .metric-label {
          font-size: 0.8rem;
          color: var(--text-medium);
          font-weight: 600;
        }

        .parent-tips-card {
          background: #E6FCF5;
          border: 2px solid #20C997;
          border-radius: var(--radius-md);
          padding: 16px;
          margin-bottom: 20px;
        }

        .tips-title {
          font-family: var(--font-bubble);
          font-size: 1.05rem;
          font-weight: 800;
          color: #087F5B;
          margin-bottom: 8px;
        }

        .tips-list {
          padding-left: 20px;
          font-size: 0.9rem;
          color: #232946;
          line-height: 1.5;
        }

        .tips-list li {
          margin-bottom: 6px;
        }

        .parent-actions-footer {
          display: flex;
          justify-content: flex-end;
        }

        .btn-switch-profile {
          padding: 10px 22px;
          font-size: 0.95rem;
        }
      `}</style>
    </div>
  )
}
