import React, { useEffect, useState } from 'react'
import { sounds } from '../../utils/soundEffects'
import backendApi from '../../services/backendApi'
import { Trophy, Star, X, Check, Lock } from 'lucide-react'

export default function TrophyModal({ stars = 0, onClose }) {
  const [badges, setBadges] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    backendApi.analytics.getOverview()
      .then((res) => setBadges(res.achievements || []))
      .catch(() => setBadges([]))
      .finally(() => setLoading(false))
  }, [])
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content-box trophy-modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="trophy-header-bar">
          <div className="trophy-title-group">
            <span className="star-glow" style={{ fontSize: '2rem' }}>🏆</span>
            <div>
              <h2 className="trophy-main-title">Hall of Trophies & Badges</h2>
              <p className="trophy-sub-title">Collect stars to unlock your super badges!</p>
            </div>
          </div>
          <button type="button" onClick={() => { sounds.playClick(); onClose(); }} className="btn-close-modal">
            <X size={24} />
          </button>
        </div>

        {/* Current Stars Banner */}
        <div className="stars-status-banner">
          <div className="stars-info-left">
            <span className="star-big-icon">⭐</span>
            <div>
              <span className="stars-count-val">{stars}</span>
              <span className="stars-count-label">Total Stars Earned</span>
            </div>
          </div>
          <span className="keep-playing-tip">Keep playing activities to collect more stars!</span>
        </div>

        {/* Badges Grid (Live from SQLite) */}
        <div className="badges-showcase-grid">
          {loading ? (
            <p style={{ gridColumn: '1 / -1', textAlign: 'center', fontWeight: 700 }}>Loading your earned badges...</p>
          ) : badges.map((b) => {
            const isUnlocked = Boolean(b.unlocked)
            return (
              <div
                key={b.badgeId}
                className={`badge-item-card ${isUnlocked ? 'badge-unlocked' : 'badge-locked'}`}
              >
                <div className="badge-icon-bubble">
                  <span className="badge-emoji">{b.emoji}</span>
                  {isUnlocked ? (
                    <span className="badge-status-pill pill-unlocked">
                      <Check size={12} strokeWidth={3} /> Unlocked
                    </span>
                  ) : (
                    <span className="badge-status-pill pill-locked">
                      <Lock size={12} /> Locked
                    </span>
                  )}
                </div>
                <h4 className="badge-name">{b.title}</h4>
                <p className="badge-desc">{b.description}</p>
              </div>
            )
          })}
        </div>

        <div className="trophy-footer">
          <button type="button" onClick={() => { sounds.playClick(); onClose(); }} className="btn-bubble btn-bubble-yellow btn-keep-learning">
            Awesome! Keep Learning! 🚀
          </button>
        </div>
      </div>

      <style>{`
        .trophy-modal-content {
          padding: 24px;
          max-width: 640px;
        }

        .trophy-header-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .trophy-title-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .trophy-main-title {
          font-size: 1.6rem;
          font-weight: 800;
          color: #232946;
          line-height: 1.2;
        }

        .trophy-sub-title {
          font-size: 0.95rem;
          color: var(--text-medium);
          font-weight: 600;
        }

        .btn-close-modal {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 3px solid #232946;
          background: #FFE3E3;
          color: #C92A2A;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 3px 0 #232946;
          transition: transform 0.15s;
        }
        .btn-close-modal:hover {
          transform: scale(1.08);
        }

        .stars-status-banner {
          background: #FFF9DB;
          border: 3px solid #FCC419;
          border-radius: var(--radius-md);
          padding: 14px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .stars-info-left {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .star-big-icon {
          font-size: 2.4rem;
        }

        .stars-count-val {
          font-family: var(--font-bubble);
          font-size: 1.8rem;
          font-weight: 800;
          color: #E67700;
          display: block;
          line-height: 1;
        }

        .stars-count-label {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--text-medium);
        }

        .keep-playing-tip {
          font-family: var(--font-bubble);
          font-size: 0.9rem;
          font-weight: 700;
          color: #232946;
        }

        .badges-showcase-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
          gap: 14px;
          margin-bottom: 24px;
        }

        .badge-item-card {
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 14px 10px;
          text-align: center;
          box-shadow: 0 4px 0 #232946;
          transition: transform 0.15s;
        }

        .badge-unlocked {
          background: #FFFFFF;
        }

        .badge-locked {
          background: #F1F3F5;
          opacity: 0.6;
          filter: grayscale(80%);
        }

        .badge-icon-bubble {
          position: relative;
          display: inline-block;
          margin-bottom: 8px;
        }

        .badge-emoji {
          font-size: 2.8rem;
          line-height: 1;
          display: block;
        }

        .badge-status-pill {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          border-radius: var(--radius-pill);
          padding: 2px 8px;
          font-family: var(--font-bubble);
          font-size: 0.72rem;
          font-weight: 700;
          border: 1.5px solid #232946;
          margin-top: 4px;
        }

        .pill-unlocked {
          background: #06D6A0;
          color: #FFF;
        }

        .pill-locked {
          background: #CBD5E1;
          color: #232946;
        }

        .badge-name {
          font-family: var(--font-bubble);
          font-size: 0.95rem;
          font-weight: 700;
          color: #232946;
          margin-bottom: 4px;
        }

        .badge-desc {
          font-size: 0.78rem;
          color: var(--text-medium);
          line-height: 1.2;
          font-weight: 500;
        }

        .trophy-footer {
          text-align: center;
        }

        .btn-keep-learning {
          width: 100%;
          max-width: 320px;
          padding: 14px 28px;
          font-size: 1.15rem;
        }
      `}</style>
    </div>
  )
}
