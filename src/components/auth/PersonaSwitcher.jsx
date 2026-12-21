import React from 'react'
import { Sparkles, Briefcase, User, Gamepad2 } from 'lucide-react'

export const PERSONAS = {
  kid: {
    id: 'kid',
    name: 'Kid Adventure',
    subtitle: 'Ages 3 – 12 • Playful & Visual',
    icon: Gamepad2,
    badge: 'Gamified & Audio',
    themeColor: '#FF5A5F',
    bgBadge: '#FFEAEB',
    description: 'Bubbly cartoon UI, mascot companions, speech audio, emoji picture login, and age-adaptive learning games.'
  },
  professional: {
    id: 'professional',
    name: 'Enterprise Professional',
    subtitle: 'Corporate • Executive & Teams',
    icon: Briefcase,
    badge: 'SSO & 2FA Compliant',
    themeColor: '#00F0FF',
    bgBadge: 'rgba(6, 182, 212, 0.15)',
    description: 'Executive dark slate UI, Work Email tenant discovery, Okta/SAML SSO, 2FA authenticator, and corporate security.'
  },
  normal: {
    id: 'normal',
    name: 'Everyday Learner',
    subtitle: 'Standard • Personal & Modern',
    icon: User,
    badge: 'Clean & Social Auth',
    themeColor: '#6366F1',
    bgBadge: '#EEF2FF',
    description: 'Clean consumer layout, social logins (Google, Apple, GitHub), live password strength meter, and magic links.'
  }
}

export default function PersonaSwitcher({ activePersona, onSelectPersona, isFloating = false }) {
  return (
    <div className={`persona-switcher-container ${isFloating ? 'floating-mode' : ''}`}>
      <div className="persona-switcher-bar">
        <div className="switcher-info">
          <span className="switcher-label">
            <Sparkles size={14} className="sparkle-icon" />
            <span>Select User Persona UI:</span>
          </span>
          <span className="switcher-hint">Tailored experiences for 3 distinct user audiences</span>
        </div>

        <div className="persona-tabs" role="tablist" aria-label="User Persona Selector">
          {Object.values(PERSONAS).map((persona) => {
            const Icon = persona.icon
            const isActive = activePersona === persona.id

            return (
              <button
                key={persona.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectPersona(persona.id)}
                className={`persona-tab-btn persona-tab-${persona.id} ${isActive ? 'active' : ''}`}
              >
                <div className="tab-icon-wrap">
                  <Icon size={18} />
                </div>
                <div className="tab-text-wrap">
                  <div className="tab-title-row">
                    <span className="tab-name">{persona.name}</span>
                    {isActive && <span className="tab-live-pill">Active UI</span>}
                  </div>
                  <span className="tab-sub">{persona.subtitle}</span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <style>{`
        .persona-switcher-container {
          width: 100%;
          position: relative;
          z-index: 99;
          transition: all 0.3s ease;
        }

        .persona-switcher-container.floating-mode {
          position: sticky;
          top: 0;
          background: rgba(15, 23, 42, 0.88);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }

        .persona-switcher-bar {
          max-width: 1200px;
          margin: 0 auto;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .switcher-info {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .switcher-label {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #E2E8F0;
        }

        .sparkle-icon {
          color: #F59E0B;
        }

        .switcher-hint {
          font-size: 0.8rem;
          color: #94A3B8;
          background: rgba(255, 255, 255, 0.08);
          padding: 2px 10px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .persona-tabs {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(0, 0, 0, 0.35);
          padding: 4px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.12);
        }

        .persona-tab-btn {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 16px;
          border-radius: 10px;
          border: 1px solid transparent;
          background: transparent;
          cursor: pointer;
          transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
          text-align: left;
          color: #94A3B8;
        }

        .persona-tab-btn:hover {
          color: #FFFFFF;
          background: rgba(255, 255, 255, 0.08);
        }

        .persona-tab-btn.active {
          color: #FFFFFF;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
        }

        /* Kid Active Tab */
        .persona-tab-btn.persona-tab-kid.active {
          background: linear-gradient(135deg, #FF5A5F 0%, #FF8364 100%);
          color: #FFFFFF;
          border-color: rgba(255, 255, 255, 0.3);
        }

        /* Professional Active Tab */
        .persona-tab-btn.persona-tab-professional.active {
          background: linear-gradient(135deg, #0284C7 0%, #0369A1 100%);
          color: #FFFFFF;
          border-color: rgba(6, 182, 212, 0.4);
          box-shadow: 0 0 15px rgba(6, 182, 212, 0.3);
        }

        /* Normal Active Tab */
        .persona-tab-btn.persona-tab-normal.active {
          background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
          color: #FFFFFF;
          border-color: rgba(255, 255, 255, 0.25);
        }

        .tab-icon-wrap {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.12);
        }

        .tab-text-wrap {
          display: flex;
          flex-direction: column;
        }

        .tab-title-row {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .tab-name {
          font-size: 0.88rem;
          font-weight: 700;
          line-height: 1.2;
        }

        .tab-live-pill {
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          background: rgba(255, 255, 255, 0.25);
          padding: 1px 6px;
          border-radius: 999px;
          font-weight: 800;
        }

        .tab-sub {
          font-size: 0.72rem;
          opacity: 0.8;
          line-height: 1.2;
        }

        @media (max-width: 900px) {
          .persona-switcher-bar {
            flex-direction: column;
            align-items: stretch;
          }
          .persona-tabs {
            flex-direction: column;
          }
          .persona-tab-btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  )
}
