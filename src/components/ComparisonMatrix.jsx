import React from 'react'
import { Sparkles, Check, X, Zap } from 'lucide-react'

const COMPARISON_ROWS = [
  {
    feature: 'Integrated Learn + Practice + Test',
    traditional: false,
    traditionalNote: 'Disconnected list learning with minimal immediate testing',
    vocabBridge: true,
    vocabBridgeNote: 'Seamless 3-step loop (Learn definition → Context practice → Micro quiz)'
  },
  {
    feature: 'Adaptive Personalized Learning',
    traditional: false,
    traditionalNote: 'Static fixed word decks regardless of user level',
    vocabBridge: true,
    vocabBridgeNote: 'Dynamic AI adaptation matching user proficiency and real-time performance'
  },
  {
    feature: 'Interactive Engagement & Active Recall',
    traditional: false,
    traditionalNote: 'Boring text-based memorization',
    vocabBridge: true,
    vocabBridgeNote: '3D Flashcards, audio pronunciation, scenario exercises, & gamified quizzes'
  },
  {
    feature: 'Comprehensive Progress & Streak Metrics',
    traditional: true,
    traditionalNote: 'Basic streak count only',
    vocabBridge: true,
    vocabBridgeNote: 'Full analytics: Words learned, accuracy %, 14-day streaks, & mastery graphs'
  },
  {
    feature: 'Spaced Repetition & Long-Term Retention',
    traditional: false,
    traditionalNote: 'High forgetting rate (80% lost within 30 days)',
    vocabBridge: true,
    vocabBridgeNote: 'Ebbinghaus curve algorithm ensuring 85%+ permanent word retention'
  }
]

export default function ComparisonMatrix() {
  return (
    <section id="comparison" className="comparison-section">
      <div className="container">
        
        <div className="section-header text-center">
          <div className="badge badge-brand mb-3">
            <Sparkles size={14} />
            <span>Why We Stand Out</span>
          </div>
          <h2 className="section-title">
            Traditional Apps vs <span className="text-gradient-primary">VocabBridge</span>
          </h2>
          <p className="section-subheading">
            See how VocabBridge bridges the gap that traditional flashcard apps leave open.
          </p>
        </div>

        <div className="matrix-table-wrapper card card-accent-blue">
          <table className="comparison-table">
            <thead>
              <tr>
                <th className="th-feature">Feature / Dimension</th>
                <th className="th-traditional">Traditional Apps</th>
                <th className="th-brand">
                  <div className="brand-th-box">
                    <Zap size={20} className="text-blue" />
                    <span>VocabBridge</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, idx) => (
                <tr key={row.feature} className={idx % 2 === 0 ? 'row-even' : ''}>
                  <td className="td-feature font-semibold">{row.feature}</td>
                  
                  <td className="td-traditional">
                    <div className="cell-content">
                      {row.traditional ? (
                        <Check size={18} className="text-green shrink-0" />
                      ) : (
                        <X size={18} className="text-red shrink-0" />
                      )}
                      <span>{row.traditionalNote}</span>
                    </div>
                  </td>

                  <td className="td-brand">
                    <div className="cell-content text-blue font-semibold">
                      <Check size={18} className="text-green shrink-0" />
                      <span>{row.vocabBridgeNote}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>

      <style>{`
        .comparison-section {
          padding: 6rem 0;
          background: #F8FAFC;
        }

        .matrix-table-wrapper {
          padding: 1.75rem;
          overflow-x: auto;
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-card);
          background: #FFFFFF;
          border-radius: var(--radius-card);
        }

        .comparison-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        .comparison-table th, .comparison-table td {
          padding: 1.35rem 1.6rem;
          border-bottom: 1px solid var(--border-color);
        }

        .th-feature {
          width: 28%;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1.05rem;
          color: var(--text-primary);
        }

        .th-traditional {
          width: 36%;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1.05rem;
          color: var(--text-secondary);
        }

        .th-brand {
          width: 36%;
          background: var(--primary-blue-light);
          border-radius: 12px 12px 0 0;
        }

        .brand-th-box {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-heading);
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--primary-blue);
        }

        .row-even {
          background: #F8FAFC;
        }

        .td-feature {
          font-family: var(--font-body);
          font-size: 0.975rem;
          color: var(--text-primary);
        }

        .cell-content {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.925rem;
          line-height: 1.5;
          color: var(--text-primary);
        }

        .shrink-0 { flex-shrink: 0; margin-top: 0.15rem; }

        .td-brand {
          background: rgba(239, 246, 255, 0.45);
        }

        .font-semibold { font-weight: 600; }

        @media (max-width: 768px) {
          .comparison-table th, .comparison-table td {
            padding: 0.85rem;
          }
        }
      `}</style>
    </section>
  )
}
