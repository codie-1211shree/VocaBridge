import React, { useState } from 'react'
import { 
  BookOpenCheck, 
  Sliders, 
  Gamepad2, 
  TrendingUp, 
  BrainCircuit, 
  Sparkles, 
  Flame, 
  Zap, 
  CheckCircle
} from 'lucide-react'
import AnimatedCounter from './AnimatedCounter'

// Demo data for Feature 1 (Learn + Practice + Test)
const FEATURE1_STEPS = [
  {
    step: 1,
    title: '1. Learn',
    word: 'Meticulous',
    type: 'adjective',
    definition: 'Showing great attention to detail; very careful and precise.',
    example: 'He gave meticulous attention to every detail of the plan.'
  },
  {
    step: 2,
    title: '2. Practice',
    question: 'Fill in the blank:',
    sentence: 'The architect drew _____ blueprints for the skyscraper.',
    options: ['meticulous', 'careless', 'hasty'],
    correct: 0
  },
  {
    step: 3,
    title: '3. Test',
    question: 'Which word is a synonym of "Meticulous"?',
    options: ['Painstaking', 'Superficial', 'Impetuous'],
    correct: 0
  }
]

// Demo data for Feature 2 (Personalized Learning)
const PERSONALIZED_LEVELS = [
  {
    level: 'Beginner',
    tag: 'Level A1-A2',
    sampleWord: 'Articulate',
    desc: 'Expressing oneself clearly and fluently.',
    dailyGoal: '5 words/day',
    aiAdaptivity: 'Low Complexity • High Repetition'
  },
  {
    level: 'Intermediate',
    tag: 'Level B1-B2',
    sampleWord: 'Pragmatic',
    desc: 'Dealing with things sensibly and realistically.',
    dailyGoal: '10 words/day',
    aiAdaptivity: 'Contextual Scenarios • Moderate Pace'
  },
  {
    level: 'Advanced / GRE',
    tag: 'Level C1-C2',
    sampleWord: 'Quintessential',
    desc: 'Representing the most perfect or typical example.',
    dailyGoal: '15 words/day',
    aiAdaptivity: 'Nuanced Synonyms • Advanced Nuance'
  }
]

export default function UspSection() {
  // Feature 1 State
  const [f1Step, setF1Step] = useState(0)
  const [f1SelectedOption, setF1SelectedOption] = useState(null)

  // Feature 2 State
  const [f2LevelIndex, setF2LevelIndex] = useState(1) // Intermediate default

  // Feature 3 State (Interactive Card Flip)
  const [isFlipped, setIsFlipped] = useState(false)

  // Feature 4 State (Streak Counter & Accuracy)
  const [streakCount, setStreakCount] = useState(12)
  const [isStreakBoosted, setIsStreakBoosted] = useState(false)

  // Feature 5 State (Retention Curve Toggle)
  const [retentionMode, setRetentionMode] = useState('spaced') // 'spaced' vs 'cramming'

  const triggerStreakBoost = () => {
    if (!isStreakBoosted) {
      setStreakCount(prev => prev + 1)
      setIsStreakBoosted(true)
    }
  }

  return (
    <section id="usp-section" className="usp-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header text-center">
          <div className="badge badge-brand mb-3">
            <Sparkles size={14} />
            <span>Unique Selling Proposition</span>
          </div>

          <h2 className="section-title">
            Why Choose <span className="text-gradient-primary">VocabBridge</span>?
          </h2>

          <p className="section-subheading">
            More than just learning words — VocabBridge helps you learn, practice, remember, and use vocabulary effectively.
          </p>

          {/* Main USP Highlight Callout Card */}
          <div className="main-usp-banner card card-accent-blue">
            <div className="usp-icon-badge">
              <Zap size={26} className="text-blue" />
            </div>
            <div className="usp-banner-text">
              <span className="usp-banner-tag">OUR CORE ADVANTAGE</span>
              <p className="usp-banner-quote">
                “VocabBridge combines personalized vocabulary learning, interactive practice, and progress tracking in a single platform, helping users not only learn new words but also retain and use them effectively.”
              </p>
            </div>
          </div>
        </div>

        {/* 5 USP Feature Cards Grid */}
        <div id="usp-cards" className="usp-grid">

          {/* USP CARD 1: Learn + Practice + Test */}
          <div className="card usp-card card-accent-blue">
            <div className="card-top">
              <div className="card-icon-box icon-blue">
                <BookOpenCheck size={24} />
              </div>
              <span className="card-number">01</span>
            </div>

            <h3 className="usp-card-title">1. Learn + Practice + Test</h3>
            <p className="usp-card-desc">
              Users can learn new vocabulary, practice immediately, and test their knowledge in one platform.
            </p>

            {/* Live Mini Demo 1 */}
            <div className="card-demo-container">
              <div className="demo-tabs-mini">
                {FEATURE1_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    onClick={() => { setF1Step(idx); setF1SelectedOption(null); }}
                    className={`mini-tab ${f1Step === idx ? 'active-blue' : ''}`}
                  >
                    {s.title}
                  </button>
                ))}
              </div>

              <div className="mini-demo-content">
                {f1Step === 0 && (
                  <div className="step-learn-box">
                    <span className="word-term vocab-word">{FEATURE1_STEPS[0].word}</span>
                    <span className="word-pos"> ({FEATURE1_STEPS[0].type})</span>
                    <p className="word-def">{FEATURE1_STEPS[0].definition}</p>
                    <p className="word-ex">"{FEATURE1_STEPS[0].example}"</p>
                  </div>
                )}

                {f1Step === 1 && (
                  <div className="step-quiz-box">
                    <p className="quiz-q">{FEATURE1_STEPS[1].sentence}</p>
                    <div className="quiz-options">
                      {FEATURE1_STEPS[1].options.map((opt, i) => (
                        <button
                          key={opt}
                          onClick={() => setF1SelectedOption(i)}
                          className={`quiz-opt-btn ${f1SelectedOption === i ? (i === FEATURE1_STEPS[1].correct ? 'correct animate-success' : 'wrong animate-shake') : ''}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {f1SelectedOption === FEATURE1_STEPS[1].correct && (
                      <span className="feedback-pass">✓ Perfect! Immediately practiced in context.</span>
                    )}
                  </div>
                )}

                {f1Step === 2 && (
                  <div className="step-quiz-box">
                    <p className="quiz-q">{FEATURE1_STEPS[2].question}</p>
                    <div className="quiz-options">
                      {FEATURE1_STEPS[2].options.map((opt, i) => (
                        <button
                          key={opt}
                          onClick={() => setF1SelectedOption(i)}
                          className={`quiz-opt-btn ${f1SelectedOption === i ? (i === FEATURE1_STEPS[2].correct ? 'correct animate-success' : 'wrong animate-shake') : ''}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {f1SelectedOption === FEATURE1_STEPS[2].correct && (
                      <span className="feedback-pass">✓ Excellent! Knowledge validated.</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>


          {/* USP CARD 2: Personalized Learning */}
          <div className="card usp-card card-accent-purple">
            <div className="card-top">
              <div className="card-icon-box icon-purple">
                <Sliders size={24} />
              </div>
              <span className="card-number">02</span>
            </div>

            <h3 className="usp-card-title">2. Personalized Learning</h3>
            <p className="usp-card-desc">
              The learning experience adapts according to the user's vocabulary level and performance.
            </p>

            {/* Live Mini Demo 2 */}
            <div className="card-demo-container">
              <div className="level-selector-row">
                {PERSONALIZED_LEVELS.map((lvl, idx) => (
                  <button
                    key={lvl.level}
                    onClick={() => setF2LevelIndex(idx)}
                    className={`level-btn ${f2LevelIndex === idx ? 'active-purple' : ''}`}
                  >
                    {lvl.level.split(' ')[0]}
                  </button>
                ))}
              </div>

              <div className="personalized-preview-box">
                <div className="lvl-meta-row">
                  <span className="lvl-tag">{PERSONALIZED_LEVELS[f2LevelIndex].tag}</span>
                  <span className="lvl-goal">{PERSONALIZED_LEVELS[f2LevelIndex].dailyGoal}</span>
                </div>

                <div className="target-word-display">
                  <span className="target-label">Adapted Word:</span>
                  <strong className="target-word vocab-word">{PERSONALIZED_LEVELS[f2LevelIndex].sampleWord}</strong>
                </div>
                <p className="target-desc">{PERSONALIZED_LEVELS[f2LevelIndex].desc}</p>

                <div className="ai-adaptivity-indicator">
                  <Sparkles size={13} className="text-purple" />
                  <span>{PERSONALIZED_LEVELS[f2LevelIndex].aiAdaptivity}</span>
                </div>
              </div>
            </div>
          </div>


          {/* USP CARD 3: Interactive Learning */}
          <div className="card usp-card card-accent-green">
            <div className="card-top">
              <div className="card-icon-box icon-green">
                <Gamepad2 size={24} />
              </div>
              <span className="card-number">03</span>
            </div>

            <h3 className="usp-card-title">3. Interactive Learning</h3>
            <p className="usp-card-desc">
              Use engaging learning methods such as flashcards, quizzes, and interactive activities instead of traditional memorization.
            </p>

            {/* Live Mini Demo 3 */}
            <div className="card-demo-container">
              <div 
                className={`flip-card ${isFlipped ? 'flipped' : ''}`} 
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <span className="flip-hint">Click Card to Flip 🔄</span>
                    <h4 className="card-word vocab-word">Ubiquitous</h4>
                    <span className="card-phonetic">/juːˈbɪk.wɪ.təs/</span>
                  </div>

                  <div className="flip-card-back">
                    <span className="card-back-tag">Definition & Synonyms</span>
                    <p className="card-back-def">Present, appearing, or found everywhere.</p>
                    <div className="synonym-tags">
                      <span>Omnipresent</span>
                      <span>Pervasive</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>


          {/* USP CARD 4: Progress Tracking */}
          <div className="card usp-card card-accent-orange">
            <div className="card-top">
              <div className="card-icon-box icon-orange">
                <TrendingUp size={24} />
              </div>
              <span className="card-number">04</span>
            </div>

            <h3 className="usp-card-title">4. Progress Tracking</h3>
            <p className="usp-card-desc">
              Allow users to monitor words learned, quiz scores, accuracy, learning progress, and daily learning streaks.
            </p>

            {/* Live Mini Demo 4 */}
            <div className="card-demo-container">
              <div className="dashboard-widget">
                <div className="widget-row">
                  <div className="streak-badge-box">
                    <Flame size={22} className="text-orange" />
                    <div>
                      <span className="streak-count">{streakCount} Days</span>
                      <span className="widget-sub">Active Learning Streak</span>
                    </div>
                  </div>

                  <button 
                    onClick={triggerStreakBoost}
                    disabled={isStreakBoosted} 
                    className="btn-streak-boost"
                  >
                    {isStreakBoosted ? 'Completed Today! ✓' : '+ Complete Daily Lesson'}
                  </button>
                </div>

                {/* Animated Progress Bar */}
                <div className="widget-progress">
                  <div className="progress-label-row">
                    <span>Quiz Accuracy</span>
                    <span className="font-bold text-blue">88%</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: '88%' }}></div>
                  </div>
                </div>

                <div className="stats-mini-grid">
                  <div className="stat-pill">
                    <strong><AnimatedCounter value="142" /></strong>
                    <span>Words Mastered</span>
                  </div>
                  <div className="stat-pill">
                    <strong><AnimatedCounter value="94" suffix="%" /></strong>
                    <span>Retention Rate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>


          {/* USP CARD 5: Better Retention */}
          <div className="card usp-card span-full-width card-accent-gradient">
            <div className="card-top">
              <div className="card-icon-box icon-purple">
                <BrainCircuit size={24} />
              </div>
              <span className="card-number">05</span>
            </div>

            <div className="card-retention-content">
              <div>
                <h3 className="usp-card-title">5. Better Retention</h3>
                <p className="usp-card-desc">
                  Encourage regular practice and revision to help users remember vocabulary for a longer period and use words effectively in real-life communication.
                </p>
                <div className="retention-highlights">
                  <div className="retention-item">
                    <CheckCircle size={18} className="text-green" />
                    <span>Scientific Spaced Repetition Algorithm (Ebbinghaus Curve)</span>
                  </div>
                  <div className="retention-item">
                    <CheckCircle size={18} className="text-green" />
                    <span>Active recall contextual exercises for real-world usage</span>
                  </div>
                </div>
              </div>

              {/* Live Mini Demo 5 - Memory Curve Visualizer */}
              <div className="card-demo-container retention-demo-box">
                <div className="retention-toggle-row">
                  <button 
                    onClick={() => setRetentionMode('spaced')}
                    className={`ret-toggle-btn ${retentionMode === 'spaced' ? 'active-spaced' : ''}`}
                  >
                    VocabBridge Spaced Repetition (85% Saved)
                  </button>
                  <button 
                    onClick={() => setRetentionMode('cramming')}
                    className={`ret-toggle-btn ${retentionMode === 'cramming' ? 'active-cram' : ''}`}
                  >
                    Traditional Cramming (20% Retained)
                  </button>
                </div>

                <div className="curve-visualizer">
                  <div className="chart-bar-group">
                    <div className="chart-bar-col">
                      <div 
                        className={`bar-fill ${retentionMode === 'spaced' ? 'bg-green' : 'bg-red'}`} 
                        style={{ height: retentionMode === 'spaced' ? '95%' : '90%' }}
                      ></div>
                      <span>Day 1</span>
                    </div>
                    <div className="chart-bar-col">
                      <div 
                        className={`bar-fill ${retentionMode === 'spaced' ? 'bg-green' : 'bg-red'}`} 
                        style={{ height: retentionMode === 'spaced' ? '90%' : '50%' }}
                      ></div>
                      <span>Day 3</span>
                    </div>
                    <div className="chart-bar-col">
                      <div 
                        className={`bar-fill ${retentionMode === 'spaced' ? 'bg-green' : 'bg-red'}`} 
                        style={{ height: retentionMode === 'spaced' ? '88%' : '30%' }}
                      ></div>
                      <span>Day 7</span>
                    </div>
                    <div className="chart-bar-col">
                      <div 
                        className={`bar-fill ${retentionMode === 'spaced' ? 'bg-green' : 'bg-red'}`} 
                        style={{ height: retentionMode === 'spaced' ? '85%' : '20%' }}
                      ></div>
                      <span>Day 30</span>
                    </div>
                  </div>
                  <div className="curve-result-tag">
                    {retentionMode === 'spaced' ? (
                      <span className="text-green font-bold">✓ 85% Words permanent in memory bank</span>
                    ) : (
                      <span className="text-red font-bold">⚠️ 80% Words forgotten after 1 month without revision</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        .usp-section {
          padding: 6rem 0;
          background: #F8FAFC;
        }

        .text-center { text-align: center; }

        .section-header {
          max-width: 900px;
          margin: 0 auto 3.5rem auto;
        }

        .section-title {
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 2.75rem;
          margin-bottom: 0.85rem;
          color: var(--text-primary);
        }

        .section-subheading {
          font-family: var(--font-body);
          font-size: 1.15rem;
          color: var(--text-secondary);
          margin-bottom: 2.25rem;
          line-height: 1.6;
        }

        /* Main USP Banner */
        .main-usp-banner {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.85rem 2.25rem;
          text-align: left;
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-card);
        }

        .usp-icon-badge {
          width: 56px;
          height: 56px;
          border-radius: 14px;
          background: var(--primary-blue-light);
          border: 1px solid var(--primary-blue-border);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .usp-banner-tag {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--primary-blue);
          display: block;
          margin-bottom: 0.25rem;
        }

        .usp-banner-quote {
          font-size: 1.075rem;
          font-weight: 500;
          color: var(--text-primary);
          line-height: 1.5;
        }

        /* Grid Layout */
        .usp-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2.25rem;
        }

        .span-full-width {
          grid-column: span 2;
        }

        .usp-card {
          padding: 2.25rem;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #FFFFFF;
        }

        .card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .card-icon-box {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .icon-blue { background: var(--primary-blue-light); color: var(--primary-blue); border: 1px solid var(--primary-blue-border); }
        .icon-purple { background: var(--secondary-purple-light); color: var(--secondary-purple); border: 1px solid var(--secondary-purple-border); }
        .icon-green { background: var(--success-green-light); color: var(--success-green); border: 1px solid var(--success-green-border); }
        .icon-orange { background: var(--accent-orange-light); color: var(--accent-orange); border: 1px solid rgba(245, 158, 11, 0.3); }

        .card-number {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-muted);
          opacity: 0.4;
        }

        .usp-card-title {
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1.4rem;
          margin-bottom: 0.5rem;
          color: var(--text-primary);
        }

        .usp-card-desc {
          font-family: var(--font-body);
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        /* Demo Container */
        .card-demo-container {
          background: #F8FAFC;
          border: 1px solid var(--border-color);
          border-radius: 14px;
          padding: 1.25rem;
        }

        /* Demo 1 Switcher */
        .demo-tabs-mini {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 0.5rem;
        }

        .mini-tab {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          font-size: 0.8rem;
          font-weight: 500;
          cursor: pointer;
          padding: 0.35rem 0.75rem;
          border-radius: 6px;
          transition: all var(--transition-fast);
        }

        .mini-tab.active-blue {
          background: var(--primary-blue);
          color: #FFFFFF;
          font-weight: 600;
        }

        .step-learn-box .word-term {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--primary-blue);
        }

        .step-learn-box .word-pos {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .word-def {
          font-size: 0.9rem;
          margin: 0.4rem 0;
          color: var(--text-primary);
        }

        .word-ex {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-style: italic;
        }

        .quiz-q {
          font-size: 0.9rem;
          font-weight: 500;
          margin-bottom: 0.75rem;
          color: var(--text-primary);
        }

        .quiz-options {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .quiz-opt-btn {
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          color: var(--text-primary);
          padding: 0.45rem 0.9rem;
          border-radius: 8px;
          font-size: 0.825rem;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .quiz-opt-btn.correct {
          background: var(--success-green-light);
          border-color: var(--success-green);
          color: var(--success-green);
          font-weight: 600;
        }

        .quiz-opt-btn.wrong {
          background: var(--error-red-light);
          border-color: var(--error-red);
          color: var(--error-red);
        }

        .feedback-pass {
          display: block;
          margin-top: 0.6rem;
          font-size: 0.8rem;
          color: var(--success-green);
          font-weight: 600;
        }

        /* Demo 2 Styles */
        .level-selector-row {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .level-btn {
          flex: 1;
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          padding: 0.4rem;
          border-radius: 6px;
          font-size: 0.8rem;
          font-weight: 500;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .level-btn.active-purple {
          background: var(--secondary-purple);
          color: #FFFFFF;
          border-color: var(--secondary-purple);
          font-weight: 600;
        }

        .lvl-meta-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.775rem;
          margin-bottom: 0.5rem;
        }

        .lvl-tag {
          color: var(--secondary-purple);
          font-weight: 600;
        }

        .lvl-goal {
          color: var(--text-secondary);
        }

        .target-word-display {
          margin-bottom: 0.25rem;
        }

        .target-label {
          font-size: 0.8rem;
          color: var(--text-secondary);
          margin-right: 0.4rem;
        }

        .target-word {
          font-size: 1.1rem;
          color: var(--text-primary);
        }

        .target-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
        }

        .ai-adaptivity-indicator {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.775rem;
          color: var(--secondary-purple);
          background: var(--secondary-purple-light);
          padding: 0.35rem 0.7rem;
          border-radius: 6px;
          border: 1px solid var(--secondary-purple-border);
        }

        /* Demo 3 Styles */
        .flip-hint {
          font-size: 0.75rem;
          color: var(--primary-blue);
          font-weight: 600;
          margin-bottom: 0.4rem;
        }

        .card-word {
          font-size: 1.6rem;
          color: var(--text-primary);
        }

        .card-phonetic {
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .card-back-tag {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: var(--primary-blue);
          font-weight: 600;
        }

        .card-back-def {
          font-size: 0.9rem;
          margin: 0.35rem 0;
          color: var(--text-primary);
        }

        .synonym-tags {
          display: flex;
          gap: 0.5rem;
          justify-content: center;
        }

        .synonym-tags span {
          background: var(--primary-blue-light);
          color: var(--primary-blue);
          font-size: 0.75rem;
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-pill);
          font-weight: 500;
        }

        /* Demo 4 Styles */
        .streak-badge-box {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .streak-count {
          font-family: var(--font-heading);
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--accent-orange);
          display: block;
        }

        .widget-sub {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .widget-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1rem;
        }

        .btn-streak-boost {
          background: var(--accent-orange-light);
          border: 1px solid rgba(245, 158, 11, 0.35);
          color: #D97706;
          font-size: 0.775rem;
          font-weight: 600;
          padding: 0.4rem 0.85rem;
          border-radius: var(--radius-pill);
          cursor: pointer;
        }

        .widget-progress {
          margin-bottom: 1rem;
        }

        .progress-label-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          margin-bottom: 0.35rem;
          color: var(--text-secondary);
        }

        .stats-mini-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.65rem;
        }

        .stat-pill {
          background: #FFFFFF;
          padding: 0.6rem;
          border-radius: 10px;
          text-align: center;
          border: 1px solid var(--border-color);
        }

        .stat-pill strong {
          display: block;
          font-size: 1.05rem;
          color: var(--text-primary);
        }

        .stat-pill span {
          font-size: 0.725rem;
          color: var(--text-secondary);
        }

        /* Demo 5 (Retention) Styles */
        .card-retention-content {
          display: grid;
          grid-template-columns: 1fr 1.1fr;
          gap: 2.5rem;
          align-items: center;
        }

        .retention-highlights {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
          margin-top: 1.25rem;
        }

        .retention-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.925rem;
          color: var(--text-primary);
        }

        .retention-demo-box {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .retention-toggle-row {
          display: flex;
          gap: 0.5rem;
        }

        .ret-toggle-btn {
          flex: 1;
          font-size: 0.775rem;
          padding: 0.55rem;
          border-radius: 8px;
          border: 1px solid var(--border-color);
          background: #FFFFFF;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .ret-toggle-btn.active-spaced {
          background: var(--success-green-light);
          border-color: var(--success-green);
          color: var(--success-green);
          font-weight: 600;
        }

        .ret-toggle-btn.active-cram {
          background: var(--error-red-light);
          border-color: var(--error-red);
          color: var(--error-red);
          font-weight: 600;
        }

        .curve-visualizer {
          background: #FFFFFF;
          padding: 1.35rem;
          border-radius: 12px;
          border: 1px solid var(--border-color);
        }

        .chart-bar-group {
          display: flex;
          justify-content: space-around;
          align-items: flex-end;
          height: 130px;
          border-bottom: 1.5px dashed var(--border-color);
          padding-bottom: 0.5rem;
          margin-bottom: 0.85rem;
        }

        .chart-bar-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.35rem;
          height: 100%;
          justify-content: flex-end;
        }

        .bar-fill {
          width: 34px;
          border-radius: 6px 6px 0 0;
          transition: height 500ms ease;
        }

        .bg-green { background: var(--success-green); }
        .bg-red { background: var(--error-red); }

        .chart-bar-col span {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .curve-result-tag {
          text-align: center;
          font-size: 0.825rem;
        }

        .font-bold { font-weight: 600; }

        @media (max-width: 992px) {
          .usp-grid {
            grid-template-columns: 1fr;
          }
          .span-full-width {
            grid-column: span 1;
          }
          .card-retention-content {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  )
}
