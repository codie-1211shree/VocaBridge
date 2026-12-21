import React, { useState } from 'react'
import { Sparkles, ArrowRight, Play, CheckCircle2, Volume2, Zap, Users, TrendingUp, Star } from 'lucide-react'
import AnimatedCounter from './AnimatedCounter'

const HERO_WORDS = [
  {
    word: 'Eloquence',
    phonetic: '/ˈel.ə.kwəns/',
    partOfSpeech: 'noun',
    definition: 'Fluent or persuasive speaking or writing.',
    traditionalMethod: 'Cram definition: "fluent speech". Forgot in 2 days.',
    bridgeMethod: 'Used actively in debate: "Her eloquence captivated the entire board meeting."',
    mastery: '96% Retention'
  },
  {
    word: 'Perspicacious',
    phonetic: '/ˌpɜː.spɪˈkeɪ.ʃəs/',
    partOfSpeech: 'adjective',
    definition: 'Having a ready insight into and understanding of things; keen.',
    traditionalMethod: 'Rote memory list: Hard word #42. Confused with perspicuous.',
    bridgeMethod: 'Context scenario: "The perspicacious analyst spotted the market trend early."',
    mastery: '94% Retention'
  },
  {
    word: 'Resilience',
    phonetic: '/rɪˈzɪl.jəns/',
    partOfSpeech: 'noun',
    definition: 'The capacity to withstand or recover quickly from difficulties.',
    traditionalMethod: 'Simple translation. Lack of real usage examples.',
    bridgeMethod: 'Spaced review challenge: "Our team showed remarkable resilience during the launch."',
    mastery: '98% Retention'
  }
]

export default function Hero() {
  const [selectedWordIndex, setSelectedWordIndex] = useState(0)
  const activeWord = HERO_WORDS[selectedWordIndex]

  const playPronunciation = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(activeWord.word)
      utterance.rate = 0.9
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <section className="hero-section">
      {/* Background Decorative Color Ambient Glows */}
      <div className="hero-glow glow-blue"></div>
      <div className="hero-glow glow-purple"></div>

      <div className="container hero-container">
        {/* Left Text Content */}
        <div className="hero-content">
          <div className="badge badge-brand mb-4">
            <Sparkles size={14} />
            <span>Next-Gen Vocabulary Platform</span>
          </div>

          <h1 className="hero-title">
            Bridge the Gap Between <span className="text-gradient-blue">Learning Words</span> and <span className="text-gradient-purple">Using Them</span>
          </h1>

          <p className="hero-subtitle">
            Traditional apps force you to memorize word lists that disappear in days. 
            <strong> VocabBridge</strong> creates a personalized, interactive pathway so you truly internalize and apply new vocabulary in real life.
          </p>

          <div className="hero-cta-group">
            <a href="#usp-section" className="btn btn-primary btn-hero">
              <span>Why Choose VocabBridge?</span>
              <ArrowRight size={18} />
            </a>

            <a href="#interactive-demo" className="btn btn-secondary btn-hero">
              <Play size={16} fill="currentColor" />
              <span>Watch Interactive Demo</span>
            </a>
          </div>

          {/* Expanded Stat Cards */}
          <div className="hero-stats-grid">
            <div className="hero-stat-card border-blue">
              <div className="stat-icon-box bg-blue-light">
                <Users size={20} className="text-blue" />
              </div>
              <div>
                <span className="stat-num text-blue">
                  <AnimatedCounter value="50000" suffix="+" />
                </span>
                <span className="stat-label">Active Learners</span>
              </div>
            </div>

            <div className="hero-stat-card border-purple">
              <div className="stat-icon-box bg-purple-light">
                <TrendingUp size={20} className="text-purple" />
              </div>
              <div>
                <span className="stat-num text-purple">
                  <AnimatedCounter value="94" suffix="%" />
                </span>
                <span className="stat-label">Long-Term Retention</span>
              </div>
            </div>

            <div className="hero-stat-card border-green">
              <div className="stat-icon-box bg-green-light">
                <Star size={20} className="text-green" />
              </div>
              <div>
                <span className="stat-num text-green">4.9★</span>
                <span className="stat-label">Learner Rating</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive Showcase Box */}
        <div className="hero-showcase">
          <div className="card showcase-card card-accent-blue">
            <div className="showcase-header">
              <div className="showcase-tabs">
                {HERO_WORDS.map((w, idx) => (
                  <button
                    key={w.word}
                    onClick={() => setSelectedWordIndex(idx)}
                    className={`word-tab ${selectedWordIndex === idx ? 'active' : ''}`}
                  >
                    {w.word}
                  </button>
                ))}
              </div>
              <span className="retention-pill">
                <Zap size={13} /> {activeWord.mastery}
              </span>
            </div>

            <div className="showcase-body">
              <div className="word-heading-row">
                <div>
                  <h3 className="active-word-title vocab-word">{activeWord.word}</h3>
                  <span className="word-meta">{activeWord.phonetic} • {activeWord.partOfSpeech}</span>
                </div>
                <button onClick={playPronunciation} className="audio-btn" title="Listen Pronunciation">
                  <Volume2 size={20} />
                </button>
              </div>

              <p className="word-def">{activeWord.definition}</p>

              {/* The Bridge Visualizer */}
              <div className="bridge-visualizer">
                <div className="bridge-step step-old">
                  <div className="step-tag">Traditional Memory</div>
                  <p className="step-desc">{activeWord.traditionalMethod}</p>
                </div>

                <div className="bridge-arrow">
                  <div className="bridge-line"></div>
                  <span className="bridge-badge">VocabBridge Shift</span>
                </div>

                <div className="bridge-step step-new">
                  <div className="step-tag tag-success">Active Context Bridge</div>
                  <p className="step-desc">{activeWord.bridgeMethod}</p>
                </div>
              </div>
            </div>

            <div className="showcase-footer">
              <CheckCircle2 size={16} className="text-green" />
              <span>Interactive Spaced-Repetition Active</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding: 5rem 0 5.5rem 0;
          position: relative;
          background: var(--gradient-hero);
          border-bottom: 1px solid var(--border-color);
        }

        .hero-glow {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          pointer-events: none;
        }
        .glow-blue {
          width: 500px;
          height: 500px;
          background: rgba(37, 99, 235, 0.08);
          top: -100px;
          right: -50px;
        }
        .glow-purple {
          width: 450px;
          height: 450px;
          background: rgba(124, 58, 237, 0.08);
          bottom: -50px;
          left: -50px;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .mb-4 {
          margin-bottom: 1rem;
        }

        .hero-title {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 3.25rem;
          line-height: 1.18;
          margin-bottom: 1.25rem;
          color: var(--text-primary);
        }

        .hero-subtitle {
          font-family: var(--font-body);
          font-size: 1.125rem;
          color: var(--text-secondary);
          margin-bottom: 2.25rem;
          line-height: 1.65;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }

        .btn-hero {
          padding: 0.85rem 1.85rem;
          font-size: 1rem;
        }

        /* Hero Stat Cards */
        .hero-stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
        }

        .hero-stat-card {
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          border-radius: 14px;
          padding: 1rem 1.1rem;
          display: flex;
          align-items: center;
          gap: 0.85rem;
          box-shadow: var(--shadow-sm);
          transition: transform var(--transition-fast);
        }

        .hero-stat-card:hover {
          transform: translateY(-2px);
        }

        .border-blue { border-left: 3.5px solid var(--primary-blue); }
        .border-purple { border-left: 3.5px solid var(--secondary-purple); }
        .border-green { border-left: 3.5px solid var(--success-green); }

        .stat-icon-box {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .bg-blue-light { background: rgba(37, 99, 235, 0.08); }
        .bg-purple-light { background: rgba(124, 58, 237, 0.08); }
        .bg-green-light { background: rgba(16, 185, 129, 0.08); }

        .stat-num {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 700;
          display: block;
          line-height: 1.1;
        }

        .stat-label {
          font-size: 0.775rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        /* Showcase Card */
        .showcase-card {
          padding: 2rem;
          background: #FFFFFF;
          border-radius: var(--radius-card);
          box-shadow: 0 20px 45px -5px rgba(37, 99, 235, 0.1);
        }

        .showcase-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-color);
        }

        .showcase-tabs {
          display: flex;
          gap: 0.5rem;
        }

        .word-tab {
          font-family: var(--font-body);
          background: #F1F5F9;
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          padding: 0.4rem 0.95rem;
          border-radius: var(--radius-pill);
          font-size: 0.85rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .word-tab.active {
          background: var(--gradient-primary);
          color: #FFFFFF;
          border: none;
          font-weight: 600;
          box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
        }

        .retention-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.775rem;
          font-weight: 600;
          background: rgba(16, 185, 129, 0.08);
          color: var(--success-green);
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-pill);
          border: 1px solid rgba(16, 185, 129, 0.25);
        }

        .word-heading-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.75rem;
        }

        .active-word-title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .word-meta {
          font-size: 0.875rem;
          color: var(--primary-blue);
          font-weight: 600;
        }

        .audio-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1.5px solid var(--primary-blue-border);
          background: var(--primary-blue-light);
          color: var(--primary-blue);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .audio-btn:hover {
          background: var(--primary-blue);
          color: #FFFFFF;
          transform: scale(1.06);
        }

        .word-def {
          font-size: 0.975rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          font-style: italic;
        }

        .bridge-visualizer {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          background: #F8FAFC;
          padding: 1.35rem;
          border-radius: 14px;
          border: 1px solid var(--border-color);
        }

        .bridge-step {
          padding: 0.9rem;
          border-radius: 10px;
        }

        .step-old {
          background: #FEF2F2;
          border-left: 3.5px solid var(--error-red);
        }

        .step-new {
          background: #ECFDF5;
          border-left: 3.5px solid var(--success-green);
        }

        .step-tag {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--error-red);
          margin-bottom: 0.25rem;
        }

        .tag-success {
          color: var(--success-green);
        }

        .step-desc {
          font-size: 0.9rem;
          color: var(--text-primary);
        }

        .bridge-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .bridge-line {
          width: 100%;
          height: 2px;
          background: linear-gradient(90deg, var(--error-red), var(--success-green));
        }

        .bridge-badge {
          position: absolute;
          background: #FFFFFF;
          border: 1px solid var(--primary-blue-border);
          font-size: 0.725rem;
          font-weight: 700;
          color: var(--primary-blue);
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-pill);
          box-shadow: var(--shadow-sm);
        }

        .showcase-footer {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 1.5rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
          }
          .hero-title {
            font-size: 2.6rem;
          }
        }

        @media (max-width: 640px) {
          .hero-stats-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
