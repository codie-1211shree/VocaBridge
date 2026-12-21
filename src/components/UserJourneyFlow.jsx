import React, { useState } from 'react'
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Play,
  RotateCcw,
  BookOpen,
  Sliders,
  LayoutDashboard,
  HelpCircle,
  TrendingUp,
  BrainCircuit,
  Volume2,
  ChevronRight,
  Zap,
  Award
} from 'lucide-react'
import { sounds } from '../utils/soundEffects'
import confetti from 'canvas-confetti'

const JOURNEY_STEPS = [
  {
    step: 1,
    title: 'Landing Page',
    short: 'Discover',
    icon: Sparkles,
    desc: 'Explore the 3 tailored learning experiences for Kids, Adults, and Professionals.',
    previewTitle: 'VocabBridge Main Entrance',
    previewText: 'One unified platform delivering personalized English vocabulary experiences.'
  },
  {
    step: 2,
    title: 'Select User Type',
    short: 'Persona',
    icon: Sliders,
    desc: 'Choose Kids (Ages 3-12), Adults (Everyday Fluency), or Professionals (Executive & Career).',
    previewTitle: 'Pick Your Audience UI',
    previewText: 'Adapts color schemes, typography, activity types, and vocabulary domains.'
  },
  {
    step: 3,
    title: 'Set Learning Level',
    short: 'Proficiency',
    icon: Sliders,
    desc: 'Configure foundational age stage, CEFR fluency tier (A1-C2), or executive seniority track.',
    previewTitle: 'Tailored Calibration',
    previewText: 'Ensures vocabulary is neither too trivial nor overwhelmingly difficult.'
  },
  {
    step: 4,
    title: 'Personalized Dashboard',
    short: 'Dashboard',
    icon: LayoutDashboard,
    desc: 'Enter an age-appropriate dashboard (cartoon adventure, minimal slate, or corporate terminal).',
    previewTitle: 'Your Learning Hub',
    previewText: 'Daily goals, active streaks, words due today, and tailored interactive drills.'
  },
  {
    step: 5,
    title: 'Learn Vocabulary',
    short: 'Learn',
    icon: BookOpen,
    desc: 'Understand word definitions, phonetic audio pronunciations, and real-life context sentences.',
    previewTitle: 'Active Word Intake',
    previewText: 'Listen to native speech synthesis, explore synonyms, and visualize word usage.'
  },
  {
    step: 6,
    title: 'Practice',
    short: 'Practice',
    icon: BrainCircuit,
    desc: 'Solve contextual fill-in-the-blank puzzles, sentence constructions, and scenarios.',
    previewTitle: 'Contextual Exercises',
    previewText: 'Immediate application in practical everyday and workplace environments.'
  },
  {
    step: 7,
    title: 'Take Quiz',
    short: 'Quiz',
    icon: HelpCircle,
    desc: 'Validate retention with instant-feedback micro quizzes, celebratory confetti, and score boosts.',
    previewTitle: 'Knowledge Validation',
    previewText: 'Fast 60-second micro quizzes ensure long-term neural consolidation.'
  },
  {
    step: 8,
    title: 'View Progress',
    short: 'Analytics',
    icon: TrendingUp,
    desc: 'Monitor mastered word counts, quiz accuracy percentages, and consecutive learning streaks.',
    previewTitle: 'Real-Time Intelligence',
    previewText: 'Visible improvement indicators keep learners accountable and motivated.'
  },
  {
    step: 9,
    title: 'Revise Difficult Words',
    short: 'Revision',
    icon: RotateCcw,
    desc: 'Revisit words flagged as tricky or missed during tests through spaced review reminders.',
    previewTitle: 'Smart Spaced Revisit',
    previewText: 'Defeats the Ebbinghaus forgetting curve so learned words remain permanent.'
  }
]

export default function UserJourneyFlow({ onSelectPersona, onLaunchJourney }) {
  const [activeStepIndex, setActiveStepIndex] = useState(0)
  const [selectedPersona, setSelectedPersona] = useState('adults') // 'kids' | 'adults' | 'professionals'

  const activeStep = JOURNEY_STEPS[activeStepIndex]

  const handleNextStep = () => {
    sounds.playClick()
    if (activeStepIndex < JOURNEY_STEPS.length - 1) {
      setActiveStepIndex(prev => prev + 1)
    } else {
      sounds.playCheer()
      try {
        confetti({ particleCount: 70, spread: 80, origin: { y: 0.6 } })
      } catch (e) {}
      setActiveStepIndex(0)
    }
  }

  const handlePrevStep = () => {
    sounds.playClick()
    if (activeStepIndex > 0) {
      setActiveStepIndex(prev => prev - 1)
    }
  }

  const handleLaunchCurrentPersona = () => {
    sounds.playPop()
    if (onSelectPersona) {
      onSelectPersona(selectedPersona)
    }
  }

  return (
    <section className="user-journey-section" id="journey-section">
      <div className="container">
        
        {/* Header */}
        <div className="journey-head text-center">
          <div className="badge badge-brand mb-3">
            <Sparkles size={14} />
            <span>Structured Learning Pathway</span>
          </div>

          <h2 className="section-title">
            The Complete <span className="text-gradient-primary">VocabBridge User Journey</span>
          </h2>

          <p className="section-subtitle">
            From first arrival to permanent word mastery: experience how VocabBridge systematically guides you from learning words to confidently using them.
          </p>

          {/* Persona selector for journey preview */}
          <div className="journey-persona-pill-group">
            <span className="persona-pill-label">Simulate Journey for:</span>
            <div className="persona-pill-toggle">
              <button
                type="button"
                onClick={() => { setSelectedPersona('kids'); sounds.playPop(); }}
                className={`j-pill ${selectedPersona === 'kids' ? 'j-pill-kid' : ''}`}
              >
                🦁 Kids Adventure
              </button>
              <button
                type="button"
                onClick={() => { setSelectedPersona('adults'); sounds.playClick(); }}
                className={`j-pill ${selectedPersona === 'adults' ? 'j-pill-adult' : ''}`}
              >
                👤 Adults Everyday
              </button>
              <button
                type="button"
                onClick={() => { setSelectedPersona('professionals'); sounds.playClick(); }}
                className={`j-pill ${selectedPersona === 'professionals' ? 'j-pill-pro' : ''}`}
              >
                💼 Professionals Track
              </button>
            </div>
          </div>
        </div>

        {/* 9-Step Horizontal Progress Stepper */}
        <div className="stepper-horizontal-track" role="navigation" aria-label="User Journey Steps">
          {JOURNEY_STEPS.map((s, idx) => {
            const Icon = s.icon
            const isCompleted = idx < activeStepIndex
            const isCurrent = idx === activeStepIndex

            return (
              <button
                key={s.step}
                type="button"
                onClick={() => { setActiveStepIndex(idx); sounds.playClick(); }}
                className={`stepper-node-btn ${isCurrent ? 'node-current' : ''} ${isCompleted ? 'node-done' : ''}`}
                title={s.title}
              >
                <div className="node-circle">
                  {isCompleted ? (
                    <CheckCircle2 size={16} className="text-green" />
                  ) : (
                    <span>{s.step}</span>
                  )}
                </div>
                <span className="node-label">{s.short}</span>
              </button>
            )
          })}
        </div>

        {/* Interactive Step Detail Card */}
        <div className="journey-stage-display-card card">
          <div className="stage-top-meta">
            <div className="stage-step-tag">
              <span className="step-count-badge">Step {activeStep.step} of 9</span>
              <h3 className="stage-step-title">{activeStep.title}</h3>
            </div>

            <div className="stage-flow-arrows">
              <button
                type="button"
                onClick={handlePrevStep}
                disabled={activeStepIndex === 0}
                className="btn-stepper-nav"
                title="Previous Step"
              >
                Previous
              </button>
              <button
                type="button"
                onClick={handleNextStep}
                className="btn-stepper-nav btn-stepper-next"
                title="Next Step"
              >
                <span>{activeStepIndex === JOURNEY_STEPS.length - 1 ? 'Restart Walkthrough' : 'Next Step'}</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <p className="stage-step-description">{activeStep.desc}</p>

          {/* Interactive Simulation Window */}
          <div className="stage-simulation-window">
            <div className="sim-window-header">
              <div className="window-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <span className="sim-window-title">Live Simulator • {activeStep.previewTitle}</span>
              <span className="sim-persona-tag">Audience: {selectedPersona.toUpperCase()}</span>
            </div>

            <div className="sim-window-body">
              <div className="sim-highlight-text">
                <p>{activeStep.previewText}</p>
              </div>

              {/* Step Specific Interactive Previews */}
              {activeStep.step === 1 && (
                <div className="sim-box sim-landing-box">
                  <div className="mini-landing-banner">
                    <span className="brand-logo-text">Vocab<strong>Bridge</strong></span>
                    <span className="brand-sub-badge">“Bridge the Gap Between Learning Words and Using Them.”</span>
                  </div>
                  <p className="text-muted-xs">Welcome page introducing three dedicated learning experiences.</p>
                </div>
              )}

              {activeStep.step === 2 && (
                <div className="sim-box sim-type-box">
                  <span className="sim-subhead">Selected Audience:</span>
                  <div className="sim-audience-choice">
                    {selectedPersona === 'kids' && <span className="text-kid font-bold">🦁 Kids Adventure (Ages 3-12)</span>}
                    {selectedPersona === 'adults' && <span className="text-adult font-bold">👤 Adults Everyday Communication</span>}
                    {selectedPersona === 'professionals' && <span className="text-pro font-bold">💼 Professionals Career & Executive</span>}
                  </div>
                </div>
              )}

              {activeStep.step === 3 && (
                <div className="sim-box sim-level-box">
                  <span className="sim-subhead">Tailored Level Calibration:</span>
                  <div className="sim-levels-preview">
                    {selectedPersona === 'kids' && <span className="pill-sample">Toddler (3-5) • Explorer (6-8) • Champion (9-12)</span>}
                    {selectedPersona === 'adults' && <span className="pill-sample">Beginner (A1-A2) • Intermediate (B1-B2) • Advanced (C1-C2)</span>}
                    {selectedPersona === 'professionals' && <span className="pill-sample">Job Seeker • Mid-Management • Boardroom Executive</span>}
                  </div>
                </div>
              )}

              {activeStep.step === 4 && (
                <div className="sim-box sim-dash-box">
                  <span className="sim-subhead">Personalized Dashboard Environment:</span>
                  <p className="text-muted-xs">
                    {selectedPersona === 'kids' && 'Playful cartoon layout, animal mascot companion, stars collection & mini-games.'}
                    {selectedPersona === 'adults' && 'Clean modern dashboard, streak tracking, daily 4-word spaced repetition queue.'}
                    {selectedPersona === 'professionals' && 'Executive slate terminal, presentation terminology & corporate fluency metrics.'}
                  </p>
                </div>
              )}

              {activeStep.step === 5 && (
                <div className="sim-box sim-learn-box">
                  <div className="word-sample-card">
                    <strong className="sample-word-big">
                      {selectedPersona === 'kids' ? 'Cheerful ☀️' : (selectedPersona === 'adults' ? 'Articulate 🗣️' : 'Perspicacious 💼')}
                    </strong>
                    <p className="sample-def-line">
                      {selectedPersona === 'kids' && 'Feeling happy and positive! "She gave a cheerful wave."'}
                      {selectedPersona === 'adults' && 'Expressing ideas clearly. "He was articulate in the group discussion."'}
                      {selectedPersona === 'professionals' && 'Having deep business acumen. "The perspicacious CFO noted the market shift."'}
                    </p>
                  </div>
                </div>
              )}

              {activeStep.step === 6 && (
                <div className="sim-box sim-practice-box">
                  <span className="sim-subhead">Context Practice Challenge:</span>
                  <p className="practice-sentence-line">
                    {selectedPersona === 'kids' && 'The _____ little bunny hopped across the green meadow. [cheerful]'}
                    {selectedPersona === 'adults' && 'During our interview, she gave an _____ explanation of her background. [articulate]'}
                    {selectedPersona === 'professionals' && 'The board required a _____ analysis of our international expansion. [perspicacious]'}
                  </p>
                </div>
              )}

              {activeStep.step === 7 && (
                <div className="sim-box sim-quiz-box">
                  <span className="sim-subhead">Quick Validation Quiz:</span>
                  <p className="quiz-status-line">✓ 3 Multiple-choice questions • Immediate explanations • Audio reinforcement</p>
                </div>
              )}

              {activeStep.step === 8 && (
                <div className="sim-box sim-progress-box">
                  <div className="mini-stat-strip">
                    <div className="stat-pill-sm">🔥 12-Day Streak</div>
                    <div className="stat-pill-sm">⭐ 142 Words Mastered</div>
                    <div className="stat-pill-sm">🎯 91% Accuracy</div>
                  </div>
                </div>
              )}

              {activeStep.step === 9 && (
                <div className="sim-box sim-revision-box">
                  <span className="sim-subhead">Smart Memory Revision Queue:</span>
                  <p className="revision-note-line">Tricky words automatically resurface 24h, 3 days, and 7 days later for lifelong recall.</p>
                </div>
              )}
            </div>

            {/* Direct Launch CTA from Journey */}
            <div className="sim-footer-cta-row">
              <span className="sim-cta-prompt">Ready to step into this flow?</span>
              <button
                type="button"
                onClick={handleLaunchCurrentPersona}
                className="btn btn-primary btn-journey-launch"
              >
                <span>Launch {selectedPersona === 'kids' ? 'Kids Mode' : (selectedPersona === 'adults' ? 'Adults Mode' : 'Professionals Mode')}</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .user-journey-section {
          padding: 6rem 0;
          background: #F8FAFC;
        }

        .journey-head {
          max-width: 820px;
          margin: 0 auto 3.5rem auto;
        }

        .journey-persona-pill-group {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          margin-top: 1.5rem;
          flex-wrap: wrap;
        }

        .persona-pill-label {
          font-size: 0.85rem;
          font-weight: 700;
          color: #475569;
        }

        .persona-pill-toggle {
          display: flex;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-pill);
          padding: 0.25rem;
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
        }

        .j-pill {
          background: transparent;
          border: none;
          padding: 0.45rem 1rem;
          border-radius: var(--radius-pill);
          font-size: 0.825rem;
          font-weight: 700;
          color: #64748B;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .j-pill-kid {
          background: #FF5A5F;
          color: #FFFFFF;
        }

        .j-pill-adult {
          background: #6366F1;
          color: #FFFFFF;
        }

        .j-pill-pro {
          background: #0891B2;
          color: #FFFFFF;
        }

        /* 9-Step Horizontal Progress Stepper */
        .stepper-horizontal-track {
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
          max-width: 1100px;
          margin: 0 auto 2.5rem auto;
          padding: 0 1rem;
          overflow-x: auto;
          gap: 0.75rem;
        }

        .stepper-node-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          background: transparent;
          border: none;
          cursor: pointer;
          flex-shrink: 0;
          padding: 0.5rem;
          transition: transform 0.2s ease;
        }

        .stepper-node-btn:hover {
          transform: translateY(-2px);
        }

        .node-circle {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 2px solid #CBD5E1;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.875rem;
          font-weight: 800;
          color: #64748B;
          transition: all 0.2s ease;
        }

        .node-current .node-circle {
          border-color: var(--brand-primary);
          background: var(--brand-primary);
          color: #FFFFFF;
          box-shadow: 0 0 14px rgba(79, 70, 229, 0.4);
        }

        .node-done .node-circle {
          border-color: #10B981;
          background: #ECFDF5;
        }

        .node-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: #64748B;
          white-space: nowrap;
        }

        .node-current .node-label {
          color: var(--brand-primary);
          font-weight: 800;
        }

        /* Detail Display Card */
        .journey-stage-display-card {
          max-width: 900px;
          margin: 0 auto;
          padding: 2.25rem;
          background: #FFFFFF;
          border-radius: var(--radius-lg);
          border: 1px solid var(--border-color);
          box-shadow: 0 12px 36px rgba(15, 23, 42, 0.06);
        }

        .stage-top-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.85rem;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .step-count-badge {
          display: inline-block;
          font-size: 0.775rem;
          font-weight: 800;
          color: var(--brand-primary);
          background: #EEF2FF;
          padding: 0.2rem 0.65rem;
          border-radius: var(--radius-pill);
          margin-bottom: 0.35rem;
        }

        .stage-step-title {
          font-family: var(--font-heading);
          font-size: 1.65rem;
          font-weight: 800;
          color: #0F172A;
          margin: 0;
        }

        .stage-flow-arrows {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .btn-stepper-nav {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: #FFFFFF;
          border: 1px solid #CBD5E1;
          border-radius: var(--radius-pill);
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          font-weight: 700;
          color: #475569;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-stepper-nav:hover:not(:disabled) {
          background: #F1F5F9;
          border-color: #94A3B8;
        }

        .btn-stepper-nav:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .btn-stepper-next {
          background: var(--brand-primary);
          color: #FFFFFF;
          border-color: var(--brand-primary);
        }

        .btn-stepper-next:hover {
          background: #4338CA;
        }

        .stage-step-description {
          font-size: 1rem;
          color: #64748B;
          line-height: 1.6;
          margin-bottom: 1.75rem;
        }

        /* Simulation Window */
        .stage-simulation-window {
          background: #0F172A;
          border-radius: var(--radius-md);
          overflow: hidden;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
        }

        .sim-window-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #1E293B;
          padding: 0.65rem 1rem;
          border-bottom: 1px solid #334155;
        }

        .window-dots {
          display: flex;
          gap: 6px;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .dot-red { background: #EF4444; }
        .dot-yellow { background: #F59E0B; }
        .dot-green { background: #10B981; }

        .sim-window-title {
          font-size: 0.775rem;
          font-weight: 600;
          color: #94A3B8;
        }

        .sim-persona-tag {
          font-size: 0.725rem;
          font-weight: 800;
          color: #38BDF8;
          background: rgba(56, 189, 248, 0.15);
          padding: 0.15rem 0.5rem;
          border-radius: 4px;
        }

        .sim-window-body {
          padding: 1.5rem;
          color: #F8FAFC;
        }

        .sim-highlight-text {
          font-size: 0.925rem;
          color: #CBD5E1;
          margin-bottom: 1.25rem;
          line-height: 1.5;
        }

        .sim-box {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: var(--radius-sm);
          padding: 1rem 1.25rem;
          margin-bottom: 1rem;
        }

        .mini-landing-banner {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          margin-bottom: 0.5rem;
        }

        .brand-logo-text {
          font-size: 1.15rem;
          color: #FFFFFF;
        }

        .brand-sub-badge {
          font-size: 0.8rem;
          color: #94A3B8;
          font-style: italic;
        }

        .text-muted-xs {
          font-size: 0.8rem;
          color: #94A3B8;
          margin: 0;
        }

        .sim-subhead {
          display: block;
          font-size: 0.75rem;
          text-transform: uppercase;
          color: #94A3B8;
          letter-spacing: 0.05em;
          margin-bottom: 0.4rem;
        }

        .pill-sample {
          font-size: 0.85rem;
          color: #38BDF8;
        }

        .sample-word-big {
          display: block;
          font-size: 1.25rem;
          color: #FFFFFF;
          margin-bottom: 0.35rem;
        }

        .sample-def-line {
          font-size: 0.85rem;
          color: #CBD5E1;
          margin: 0;
        }

        .practice-sentence-line, .quiz-status-line, .revision-note-line {
          font-size: 0.85rem;
          color: #E2E8F0;
          margin: 0;
        }

        .mini-stat-strip {
          display: flex;
          gap: 0.75rem;
          flex-wrap: wrap;
        }

        .stat-pill-sm {
          background: rgba(255, 255, 255, 0.1);
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-pill);
          font-size: 0.8rem;
          font-weight: 700;
          color: #FFFFFF;
        }

        .sim-footer-cta-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 1.5rem;
          background: rgba(0, 0, 0, 0.25);
          border-top: 1px solid #1E293B;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .sim-cta-prompt {
          font-size: 0.85rem;
          color: #94A3B8;
          font-weight: 500;
        }

        .btn-journey-launch {
          padding: 0.55rem 1.15rem;
          font-size: 0.85rem;
          border-radius: var(--radius-pill);
        }
      `}</style>
    </section>
  )
}
