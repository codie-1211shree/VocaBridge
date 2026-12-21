import React, { useState, useEffect, useCallback } from 'react'
import {
  BookOpen,
  LayoutDashboard,
  Sparkles,
  Flame,
  Award,
  TrendingUp,
  BrainCircuit,
  Clock,
  ArrowRight,
  LogOut,
  RefreshCw,
  Layers,
  Compass,
  CheckCircle2,
  Play,
  MessageSquare,
  BookCheck,
  RotateCcw,
  BarChart3
} from 'lucide-react'
import AnimatedCounter from '../AnimatedCounter'
import InteractivePlayground from '../InteractivePlayground'
import ComparisonMatrix from '../ComparisonMatrix'
import LearnPracticeTestFlow from '../shared/LearnPracticeTestFlow'
import DailySentencesPanel from '../shared/DailySentencesPanel'
import ConversationPractice from '../shared/ConversationPractice'
import GrammarPractice from './GrammarPractice'
import SmartRevisionPanel from '../shared/SmartRevisionPanel'
import ProgressIntelligencePanel from '../shared/ProgressIntelligencePanel'
import backendApi from '../../services/backendApi'
import { sounds } from '../../utils/soundEffects'

export default function NormalDashboard({ profile, onRefreshUser, onLogout, onSwitchPersona, onReturnToLanding, onOpenWordBank }) {
  const [activeTab, setActiveTab] = useState('overview') // 'overview' | 'daily' | 'sentences' | 'conversations' | 'grammar' | 'revision' | 'analytics' | 'comparison'
  const [activeLevel, setActiveLevel] = useState(profile?.currentLevel || 'Intermediate')
  const [analytics, setAnalytics] = useState(null)
  const [dueWords, setDueWords] = useState([])
  const [refreshKey, setRefreshKey] = useState(0)

  const loadData = useCallback(async () => {
    try {
      const [ov, daily] = await Promise.all([
        backendApi.analytics.getOverview(),
        backendApi.vocab.fetchDailyWords('normal', 4)
      ])
      setAnalytics(ov)
      setDueWords(daily.dailyWords || [])
    } catch {
      setDueWords(backendApi.vocab.getDailyReview('normal', 4))
    }
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData, refreshKey])

  const handleUpdated = (updatedUser) => {
    if (updatedUser && onRefreshUser) onRefreshUser(updatedUser)
    setRefreshKey((k) => k + 1)
  }

  const handleLevelChange = async (lvl) => {
    setActiveLevel(lvl)
    sounds.playClick()
    try {
      const updated = await backendApi.auth.updateProfile({ currentLevel: lvl })
      if (onRefreshUser) onRefreshUser(updated)
    } catch {}
  }

  const stats = analytics?.summary || {
    streak: profile?.streak || 1,
    wordsMastered: profile?.wordsMastered || 0,
    totalWordsLearned: profile?.wordsLearned || 0,
    quizAccuracy: 0,
    masteryPercent: 0,
    dueCount: 0,
    completedActivities: 0
  }

  const handleSpeak = (text) => {
    sounds.playClick()
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.92
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="normal-dash-root">
      {/* Top Consumer Modern Header */}
      <header className="normal-dash-nav">
        <div className="normal-dash-nav-container">
          <div
            className="normal-logo-wrap"
            onClick={onReturnToLanding}
            style={{ cursor: onReturnToLanding ? 'pointer' : 'default' }}
            title="Return to VocabBridge Landing Page"
          >
            <div className="normal-icon-badge">
              <BookOpen size={20} className="text-indigo" />
            </div>
            <span className="normal-logo-title">
              Vocab<span className="text-indigo">Bridge</span>
            </span>
            <span className="normal-user-badge">Personal Account</span>
          </div>

          <div className="nav-tabs-group">
            {onReturnToLanding && (
              <button
                type="button"
                onClick={onReturnToLanding}
                className="dash-nav-tab btn-nav-tab-landing"
                title="Return to VocabBridge Landing Page"
              >
                <Compass size={16} className="text-indigo" />
                <span>Landing Page</span>
              </button>
            )}
            <button onClick={() => setActiveTab('overview')} className={`dash-nav-tab ${activeTab === 'overview' ? 'active' : ''}`}>
              <LayoutDashboard size={15} />
              <span>Overview</span>
            </button>
            <button onClick={() => setActiveTab('daily')} className={`dash-nav-tab ${activeTab === 'daily' ? 'active' : ''}`}>
              <Sparkles size={15} />
              <span>Daily Word</span>
            </button>
            <button onClick={() => setActiveTab('sentences')} className={`dash-nav-tab ${activeTab === 'sentences' ? 'active' : ''}`}>
              <Layers size={15} />
              <span>Daily Sentences</span>
            </button>
            <button onClick={() => setActiveTab('conversations')} className={`dash-nav-tab ${activeTab === 'conversations' ? 'active' : ''}`}>
              <MessageSquare size={15} />
              <span>Conversations</span>
            </button>
            <button onClick={() => setActiveTab('grammar')} className={`dash-nav-tab ${activeTab === 'grammar' ? 'active' : ''}`}>
              <BookCheck size={15} />
              <span>Grammar</span>
            </button>
            <button onClick={() => setActiveTab('revision')} className={`dash-nav-tab ${activeTab === 'revision' ? 'active' : ''}`}>
              <RotateCcw size={15} />
              <span>Smart Revision</span>
            </button>
            <button onClick={() => setActiveTab('analytics')} className={`dash-nav-tab ${activeTab === 'analytics' ? 'active' : ''}`}>
              <BarChart3 size={15} />
              <span>Analytics</span>
            </button>
            <button
              onClick={() => { if (onOpenWordBank) onOpenWordBank() }}
              className="dash-nav-tab btn-nav-tab-wordbank"
              title="Open the 1,050-word backend database"
            >
              <BookOpen size={15} className="text-indigo" />
              <span>Word Bank</span>
            </button>
          </div>

          <div className="nav-profile-actions">
            <div className="user-pill-tag">
              <div className="user-avatar-circle">
                {profile?.name ? profile.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <span className="user-pill-name">{profile?.name || 'Everyday Learner'}</span>
            </div>

            <button
              onClick={onSwitchPersona}
              className="btn-persona-switch"
              title="Test another login persona UI"
            >
              <RefreshCw size={15} />
              <span>Switch Persona</span>
            </button>

            <button
              onClick={onLogout}
              className="btn-normal-logout"
              title="Log out of session"
            >
              <LogOut size={16} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content View */}
      <main className="normal-dash-content">
        {activeTab === 'overview' && (
          <div className="overview-page">
            {/* Welcome Banner */}
            <div className="welcome-banner mb-6">
              <div>
                <div className="streak-badge-row mb-2">
                  <span className="streak-pill">
                    <Flame size={16} className="text-orange" />
                    <span>{stats.streak}-Day Streak Active</span>
                  </span>
                  <span className="goal-pill">Goal: {profile?.learningGoal || 'Daily Fluency'}</span>
                </div>
                <h1 className="welcome-title">
                  Welcome back, <span className="text-gradient-purple">{profile?.name || 'Learner'}</span>! 👋
                </h1>
                <p className="welcome-desc">
                  You have learned <strong>{stats.totalWordsLearned}</strong> words and have <strong>{stats.dueCount}</strong> due for Smart Revision today.
                </p>
              </div>

              <button onClick={() => setActiveTab('daily')} className="btn-launch-practice">
                <Play size={16} fill="currentColor" />
                <span>Start Today's Cycle</span>
              </button>
            </div>

            {/* 4 Live Database Metric Cards */}
            <div className="metrics-grid mb-6">
              <div className="stat-card border-orange">
                <div className="stat-icon-circle bg-orange-soft">
                  <Flame size={24} className="text-orange" />
                </div>
                <div>
                  <span className="stat-value text-orange">
                    <AnimatedCounter value={stats.streak} suffix=" Days" />
                  </span>
                  <span className="stat-desc">Daily Streak</span>
                </div>
              </div>

              <div className="stat-card border-blue">
                <div className="stat-icon-circle bg-blue-soft">
                  <Award size={24} className="text-blue" />
                </div>
                <div>
                  <span className="stat-value text-blue">
                    <AnimatedCounter value={stats.wordsMastered} />
                  </span>
                  <span className="stat-desc">Words Mastered</span>
                </div>
              </div>

              <div className="stat-card border-green">
                <div className="stat-icon-circle bg-green-soft">
                  <TrendingUp size={24} className="text-green" />
                </div>
                <div>
                  <span className="stat-value text-green">
                    <AnimatedCounter value={stats.quizAccuracy} suffix="%" />
                  </span>
                  <span className="stat-desc">Quiz Accuracy</span>
                </div>
              </div>

              <div className="stat-card border-purple">
                <div className="stat-icon-circle bg-purple-soft">
                  <BrainCircuit size={24} className="text-purple" />
                </div>
                <div>
                  <span className="stat-value text-purple">
                    <AnimatedCounter value={stats.masteryPercent} suffix="%" />
                  </span>
                  <span className="stat-desc">Mastery Rate</span>
                </div>
              </div>
            </div>

            {/* Main Content Split: Words Due + Adaptive Path */}
            <div className="content-split-grid">
              {/* Words Due Today */}
              <div className="card-box">
                <div className="card-box-header">
                  <div className="title-with-icon">
                    <Clock size={18} className="text-blue" />
                    <h3>Words Due for Review</h3>
                  </div>
                  <span className="count-pill">4 Words Ready</span>
                </div>

                <div className="due-words-list">
                  {dueWords.map((item, idx) => (
                    <div key={item.id || item.word} className="due-word-row">
                      <div className="word-meta-left">
                        <span className="word-main">{item.word}</span>
                        <span className="word-pos">{item.pos}</span>
                        <button
                          type="button"
                          onClick={() => handleSpeak(item.word)}
                          className="btn-pronounce-sm"
                          title="Listen to pronunciation"
                        >
                          <Play size={12} />
                        </button>
                      </div>
                      <div className="word-meta-right">
                        <span className="mastery-tag">{item.subcategory || 'Vocabulary'}</span>
                        <span className="review-time">Due Today</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="due-actions-double mt-3">
                  <button onClick={() => setActiveTab('practice')} className="btn-review-now">
                    <span>Practice These Words</span>
                    <ArrowRight size={16} />
                  </button>
                  {onOpenWordBank && (
                    <button
                      onClick={onOpenWordBank}
                      className="btn-view-all-bank"
                      title="Explore all 350 adult words"
                    >
                      <BookOpen size={15} />
                      <span>Explore 350 Words</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Adaptive Proficiency Settings */}
              <div className="card-box">
                <div className="card-box-header">
                  <div className="title-with-icon">
                    <Sparkles size={18} className="text-purple" />
                    <h3>Adaptive Difficulty Path</h3>
                  </div>
                  <span className="badge-purple">{activeLevel}</span>
                </div>

                <p className="card-desc">
                  VocabBridge continuously tracks your accuracy and adjusts sentence contexts, synonym hints, and spaced intervals.
                </p>

                <div className="level-select-grid">
                  {['Beginner', 'Intermediate', 'GRE & Advanced'].map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => handleLevelChange(lvl.split(' ')[0])}
                      className={`btn-level ${activeLevel === lvl.split(' ')[0] ? 'active' : ''}`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>

                <div className="goal-progress-box mt-4">
                  <div className="progress-labels">
                    <span>Words Learned ({stats.totalWordsLearned} / 350 Adults Bank)</span>
                    <span className="text-purple font-bold">{Math.min(100, Math.round((stats.totalWordsLearned / 350) * 100))}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div className="progress-bar-fill" style={{ width: `${Math.min(100, Math.max(2, Math.round((stats.totalWordsLearned / 350) * 100)))}%` }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'daily' && (
          <LearnPracticeTestFlow persona="normal" onProgressUpdated={handleUpdated} />
        )}

        {activeTab === 'sentences' && (
          <DailySentencesPanel persona="normal" onProgressUpdated={handleUpdated} />
        )}

        {activeTab === 'conversations' && (
          <ConversationPractice persona="normal" onProgressUpdated={handleUpdated} />
        )}

        {activeTab === 'grammar' && (
          <GrammarPractice onProgressUpdated={handleUpdated} />
        )}

        {activeTab === 'revision' && (
          <SmartRevisionPanel persona="normal" onProgressUpdated={handleUpdated} />
        )}

        {activeTab === 'analytics' && (
          <ProgressIntelligencePanel persona="normal" refreshKey={refreshKey} onOpenRevision={() => setActiveTab('revision')} />
        )}

        {activeTab === 'practice' && (
          <div className="practice-view">
            <InteractivePlayground />
          </div>
        )}

        {activeTab === 'comparison' && (
          <div className="comparison-view">
            <ComparisonMatrix />
          </div>
        )}
      </main>

      <style>{`
        .normal-dash-root {
          min-height: 100vh;
          background: #0F172A;
          color: #F8FAFC;
          font-family: 'Inter', -apple-system, sans-serif;
        }

        .normal-dash-nav {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          padding: 12px 24px;
        }

        .normal-dash-nav-container {
          max-width: 1240px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .normal-logo-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .normal-icon-badge {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          background: rgba(99, 102, 241, 0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .normal-logo-title {
          font-size: 1.25rem;
          font-weight: 800;
          color: #FFFFFF;
        }

        .normal-user-badge {
          font-size: 0.72rem;
          background: rgba(255, 255, 255, 0.08);
          color: #94A3B8;
          padding: 2px 8px;
          border-radius: 999px;
          font-weight: 600;
        }

        .nav-tabs-group {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(30, 41, 59, 0.6);
          padding: 4px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .dash-nav-tab {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: #94A3B8;
          font-size: 0.88rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .dash-nav-tab:hover {
          color: #FFFFFF;
        }

        .dash-nav-tab.active {
          background: #6366F1;
          color: #FFFFFF;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
        }

        .nav-profile-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .user-pill-tag {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.06);
          padding: 4px 12px 4px 4px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .user-avatar-circle {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #6366F1;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.85rem;
        }

        .user-pill-name {
          font-size: 0.85rem;
          font-weight: 600;
        }

        .btn-persona-switch {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(30, 41, 59, 0.6);
          color: #CBD5E1;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-persona-switch:hover {
          background: rgba(255, 255, 255, 0.08);
          color: #FFFFFF;
        }

        .btn-normal-logout {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 8px;
          border: 1px solid rgba(239, 68, 68, 0.3);
          background: rgba(239, 68, 68, 0.1);
          color: #FCA5A5;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-normal-logout:hover {
          background: rgba(239, 68, 68, 0.2);
        }

        .normal-dash-content {
          max-width: 1240px;
          margin: 0 auto;
          padding: 32px 24px 80px 24px;
        }

        .welcome-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: linear-gradient(135deg, rgba(30, 41, 59, 0.9) 0%, rgba(15, 23, 42, 0.9) 100%);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 28px 32px;
          gap: 20px;
          flex-wrap: wrap;
        }

        .streak-badge-row {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .streak-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 999px;
          background: rgba(249, 115, 22, 0.12);
          border: 1px solid rgba(249, 115, 22, 0.3);
          color: #FB923C;
          font-size: 0.8rem;
          font-weight: 700;
        }

        .goal-pill {
          font-size: 0.78rem;
          color: #94A3B8;
          background: rgba(255, 255, 255, 0.05);
          padding: 4px 10px;
          border-radius: 999px;
        }

        .welcome-title {
          font-size: 1.9rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 6px;
        }

        .text-gradient-purple {
          background: linear-gradient(135deg, #818CF8 0%, #C084FC 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .welcome-desc {
          font-size: 0.95rem;
          color: #94A3B8;
          max-width: 520px;
        }

        .btn-launch-practice {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 24px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
          color: #FFFFFF;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 16px rgba(99, 102, 241, 0.35);
        }

        .btn-launch-practice:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(99, 102, 241, 0.5);
        }

        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .stat-card {
          background: rgba(30, 41, 59, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 20px;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .stat-icon-circle {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .bg-orange-soft { background: rgba(249, 115, 22, 0.15); }
        .bg-blue-soft { background: rgba(59, 130, 246, 0.15); }
        .bg-green-soft { background: rgba(16, 185, 129, 0.15); }
        .bg-purple-soft { background: rgba(139, 92, 246, 0.15); }

        .stat-value {
          font-size: 1.6rem;
          font-weight: 800;
          display: block;
          line-height: 1.2;
        }

        .stat-desc {
          font-size: 0.8rem;
          color: #94A3B8;
        }

        .content-split-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
        }

        .card-box {
          background: rgba(30, 41, 59, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 24px;
        }

        .card-box-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }

        .title-with-icon {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1rem;
          font-weight: 700;
          color: #FFFFFF;
        }

        .count-pill {
          font-size: 0.75rem;
          background: rgba(59, 130, 246, 0.15);
          color: #60A5FA;
          padding: 2px 10px;
          border-radius: 999px;
          font-weight: 600;
        }

        .due-words-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 20px;
        }

        .due-word-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 14px;
          background: rgba(15, 23, 42, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }

        .word-main {
          font-size: 0.95rem;
          font-weight: 700;
          color: #FFFFFF;
          margin-right: 8px;
        }

        .word-pos {
          font-size: 0.78rem;
          color: #64748B;
        }

        .mastery-tag {
          font-size: 0.78rem;
          color: #10B981;
          font-weight: 600;
          margin-right: 10px;
        }

        .review-time {
          font-size: 0.75rem;
          color: #64748B;
        }

        .btn-review-now {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.05);
          color: #CBD5E1;
          font-size: 0.88rem;
          font-weight: 600;
          cursor: pointer;
        }

        .btn-review-now:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #FFFFFF;
        }

        .card-desc {
          font-size: 0.88rem;
          color: #94A3B8;
          line-height: 1.5;
          margin-bottom: 16px;
        }

        .level-select-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 8px;
          margin-bottom: 20px;
        }

        .btn-level {
          padding: 10px 8px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(15, 23, 42, 0.5);
          color: #CBD5E1;
          font-size: 0.82rem;
          font-weight: 600;
          cursor: pointer;
        }

        .btn-level.active {
          border-color: #6366F1;
          background: rgba(99, 102, 241, 0.2);
          color: #FFFFFF;
        }

        .progress-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.82rem;
          color: #94A3B8;
          margin-bottom: 6px;
        }

        .progress-bar-bg {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 999px;
          overflow: hidden;
        }

        .progress-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, #6366F1, #A855F7);
          border-radius: 999px;
        }

        .text-indigo { color: #818CF8; }
        .text-orange { color: #F97316; }
        .text-blue { color: #3B82F6; }
        .text-green { color: #10B981; }
        .text-purple { color: #A855F7; }

        .btn-pronounce-sm {
          background: rgba(255, 255, 255, 0.1);
          border: none;
          color: #94A3B8;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          margin-left: 0.35rem;
        }

        .btn-pronounce-sm:hover {
          background: #6366F1;
          color: #FFFFFF;
        }

        .due-actions-double {
          display: flex;
          gap: 0.75rem;
        }

        .btn-view-all-bank {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.65rem 1rem;
          background: rgba(99, 102, 241, 0.15);
          border: 1px solid rgba(99, 102, 241, 0.35);
          border-radius: 10px;
          color: #C7D2FE;
          font-size: 0.825rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-view-all-bank:hover {
          background: #6366F1;
          color: #FFFFFF;
        }

        .btn-nav-tab-wordbank {
          color: #C7D2FE !important;
          background: rgba(99, 102, 241, 0.15) !important;
          border-color: rgba(99, 102, 241, 0.35) !important;
        }

        .mb-6 { margin-bottom: 24px; }
        .mt-4 { margin-top: 16px; }

        @media (max-width: 800px) {
          .content-split-grid {
            grid-template-columns: 1fr;
          }
          .welcome-banner {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </div>
  )
}
