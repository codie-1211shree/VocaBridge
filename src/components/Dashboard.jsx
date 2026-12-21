import React, { useState } from 'react'
import { Flame, Award, TrendingUp, BrainCircuit, CheckCircle2, Clock, Sparkles, ArrowRight, Play } from 'lucide-react'
import AnimatedCounter from './AnimatedCounter'

const WORDS_DUE_TODAY = [
  { word: 'Meticulous', pos: 'adj.', mastery: '85%', nextReview: 'In 4 hours' },
  { word: 'Ubiquitous', pos: 'adj.', mastery: '92%', nextReview: 'Tomorrow' },
  { word: 'Sagacious', pos: 'adj.', mastery: '78%', nextReview: 'Today' },
  { word: 'Ephemeral', pos: 'adj.', mastery: '88%', nextReview: 'In 2 days' }
]

export default function Dashboard({ onNavigateToPractice }) {
  const [activeLevel, setActiveLevel] = useState('Intermediate')

  return (
    <div className="dashboard-page page-fade-in">
      <div className="container">
        
        {/* Page Header */}
        <div className="dashboard-header">
          <div>
            <div className="badge badge-brand mb-2">
              <Sparkles size={14} />
              <span>Personalized Learner Dashboard</span>
            </div>
            <h1 className="dashboard-title">
              Welcome back, <span className="text-gradient-primary">Alex</span>! 👋
            </h1>
            <p className="dashboard-subtitle">
              You are on a <strong>12-day streak</strong>. Keep up your active spaced repetition practice today!
            </p>
          </div>

          <button onClick={onNavigateToPractice} className="btn btn-primary btn-cta-dash">
            <Play size={16} fill="currentColor" />
            <span>Start Today's Practice</span>
          </button>
        </div>

        {/* Top 4 Metric Overview Cards */}
        <div className="dashboard-stats-grid mb-5">
          <div className="card stat-dash-card card-accent-orange">
            <div className="dash-icon-box bg-orange-light">
              <Flame size={24} className="text-orange" />
            </div>
            <div>
              <span className="dash-stat-num text-orange">
                <AnimatedCounter value={12} suffix=" Days" />
              </span>
              <span className="dash-stat-label">Daily Streak</span>
            </div>
          </div>

          <div className="card stat-dash-card card-accent-blue">
            <div className="dash-icon-box bg-blue-light">
              <Award size={24} className="text-blue" />
            </div>
            <div>
              <span className="dash-stat-num text-blue">
                <AnimatedCounter value={142} />
              </span>
              <span className="dash-stat-label">Words Mastered</span>
            </div>
          </div>

          <div className="card stat-dash-card card-accent-green">
            <div className="dash-icon-box bg-green-light">
              <TrendingUp size={24} className="text-green" />
            </div>
            <div>
              <span className="dash-stat-num text-green">
                <AnimatedCounter value={88} suffix="%" />
              </span>
              <span className="dash-stat-label">Quiz Accuracy</span>
            </div>
          </div>

          <div className="card stat-dash-card card-accent-purple">
            <div className="dash-icon-box bg-purple-light">
              <BrainCircuit size={24} className="text-purple" />
            </div>
            <div>
              <span className="dash-stat-num text-purple">
                <AnimatedCounter value={94} suffix="%" />
              </span>
              <span className="dash-stat-label">Retention Rate</span>
            </div>
          </div>
        </div>

        {/* Main Dashboard Split Content */}
        <div className="dashboard-main-grid">
          
          {/* Left Column: Words Due for Spaced Repetition */}
          <div className="card dash-card card-accent-blue">
            <div className="dash-card-header">
              <div className="dash-card-title-box">
                <Clock size={20} className="text-blue" />
                <h3 className="dash-card-title">Words Due for Review</h3>
              </div>
              <span className="badge badge-brand">4 Words Ready</span>
            </div>

            <div className="words-due-list">
              {WORDS_DUE_TODAY.map((item) => (
                <div key={item.word} className="due-word-row">
                  <div className="due-word-info">
                    <span className="due-word-name vocab-word">{item.word}</span>
                    <span className="due-word-pos">{item.pos}</span>
                  </div>
                  <div className="due-word-meta">
                    <span className="mastery-pill">{item.mastery} Mastery</span>
                    <span className="time-sub">{item.nextReview}</span>
                  </div>
                </div>
              ))}
            </div>

            <button onClick={onNavigateToPractice} className="btn btn-secondary w-full mt-4">
              <span>Review Now</span>
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Right Column: Adaptive Proficiency Settings & Weekly Mastery */}
          <div className="card dash-card card-accent-purple">
            <div className="dash-card-header">
              <div className="dash-card-title-box">
                <Sparkles size={20} className="text-purple" />
                <h3 className="dash-card-title">Adaptive Difficulty Path</h3>
              </div>
              <span className="badge badge-purple">{activeLevel}</span>
            </div>

            <p className="dash-desc">
              VocabBridge automatically tailors word complexity, context scenarios, and review frequency based on your performance.
            </p>

            <div className="level-tabs-grid">
              {['Beginner', 'Intermediate', 'GRE & Advanced'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setActiveLevel(lvl.split(' ')[0])}
                  className={`level-tab-btn ${activeLevel === lvl.split(' ')[0] ? 'active' : ''}`}
                >
                  {lvl}
                </button>
              ))}
            </div>

            <div className="level-summary-box">
              <div className="summary-row">
                <span>Current Goal:</span>
                <strong>10 words / day</strong>
              </div>
              <div className="summary-row">
                <span>AI Adaptivity:</span>
                <strong className="text-purple">Active Repetition • Medium Scenarios</strong>
              </div>
            </div>

            <div className="widget-progress mt-4">
              <div className="progress-label-row">
                <span>Weekly Goal Progress (42 / 50 words)</span>
                <span className="font-bold text-purple">84%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: '84%' }}></div>
              </div>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        .dashboard-page {
          padding: 3.5rem 0 5rem 0;
        }

        .dashboard-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 2.5rem;
        }

        .dashboard-title {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 2.6rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .dashboard-subtitle {
          font-family: var(--font-body);
          font-size: 1.05rem;
          color: var(--text-secondary);
        }

        .btn-cta-dash {
          padding: 0.85rem 1.75rem;
          font-size: 1rem;
        }

        /* Stats Grid */
        .dashboard-stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .stat-dash-card {
          padding: 1.35rem 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          background: #FFFFFF;
        }

        .dash-icon-box {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .dash-stat-num {
          font-family: var(--font-heading);
          font-size: 1.6rem;
          font-weight: 700;
          line-height: 1.1;
          display: block;
        }

        .dash-stat-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
          font-weight: 500;
        }

        /* Main Split Grid */
        .dashboard-main-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }

        .dash-card {
          padding: 2rem;
          background: #FFFFFF;
        }

        .dash-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
          padding-bottom: 1rem;
          border-bottom: 1px solid var(--border-color);
        }

        .dash-card-title-box {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .dash-card-title {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .words-due-list {
          display: flex;
          flex-direction: column;
          gap: 0.85rem;
        }

        .due-word-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 1.1rem;
          background: #F8FAFC;
          border: 1px solid var(--border-color);
          border-radius: 10px;
        }

        .due-word-name {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-right: 0.5rem;
        }

        .due-word-pos {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .due-word-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
        }

        .mastery-pill {
          font-size: 0.775rem;
          font-weight: 600;
          color: var(--success-green);
          background: var(--success-green-light);
          padding: 0.15rem 0.6rem;
          border-radius: var(--radius-pill);
        }

        .time-sub {
          font-size: 0.725rem;
          color: var(--text-secondary);
        }

        .w-full { width: 100%; }
        .mt-4 { margin-top: 1rem; }
        .mb-5 { margin-bottom: 2rem; }

        .dash-desc {
          font-size: 0.925rem;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
        }

        .level-tabs-grid {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }

        .level-tab-btn {
          flex: 1;
          padding: 0.55rem;
          background: #F8FAFC;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .level-tab-btn.active {
          background: var(--secondary-purple);
          color: #FFFFFF;
          border-color: var(--secondary-purple);
          font-weight: 600;
        }

        .level-summary-box {
          background: #F8FAFC;
          border: 1px solid var(--border-color);
          border-radius: 10px;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.875rem;
          color: var(--text-primary);
        }

        @media (max-width: 1024px) {
          .dashboard-stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .dashboard-main-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
