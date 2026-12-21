import React, { useState, useEffect, useCallback } from 'react'
import {
  Briefcase,
  Building2,
  TrendingUp,
  Award,
  Users,
  ShieldCheck,
  ChevronRight,
  Play,
  Volume2,
  CheckCircle2,
  Sparkles,
  BarChart3,
  FileText,
  LogOut,
  RefreshCw,
  Clock,
  Layers,
  Search,
  Compass,
  ArrowLeft,
  MessageSquare,
  RotateCcw
} from 'lucide-react'
import LearnPracticeTestFlow from '../shared/LearnPracticeTestFlow'
import DailySentencesPanel from '../shared/DailySentencesPanel'
import ConversationPractice from '../shared/ConversationPractice'
import ProfessionalWritingLab from './ProfessionalWritingLab'
import SmartRevisionPanel from '../shared/SmartRevisionPanel'
import ProgressIntelligencePanel from '../shared/ProgressIntelligencePanel'
import WordUsageCard from '../shared/WordUsageCard'
import backendApi from '../../services/backendApi'
import { sounds } from '../../utils/soundEffects'

const EXECUTIVE_TRACKS = [
  {
    id: 'boardroom',
    title: 'Boardroom & Investor Presentation',
    description: 'High-impact articulation designed for quarterly earnings, board debates, and investor summits.',
    wordsCount: 48,
    completion: '85%',
    accent: '#00F0FF',
    words: [
      {
        word: 'Perspicacious',
        phonetic: '/ˌpɜː.spɪˈkeɪ.ʃəs/',
        definition: 'Having keen mental discernment and deep business acumen.',
        executiveContext: '"The perspicacious CFO anticipated the liquidity crunch six quarters in advance."'
      },
      {
        word: 'Equanimity',
        phonetic: '/ˌek.wəˈnɪm.ə.ti/',
        definition: 'Calmness and composure, especially during high-stress corporate restructuring.',
        executiveContext: '"She fielded aggressive shareholder queries with remarkable equanimity."'
      }
    ]
  },
  {
    id: 'negotiation',
    title: 'Strategic Negotiation & M&A',
    description: 'Nuanced phraseology for multimillion-dollar enterprise licensing, vendor pacts, and term sheets.',
    wordsCount: 54,
    completion: '72%',
    accent: '#38BDF8',
    words: [
      {
        word: 'Concomitant',
        phonetic: '/kənˈkɒm.ɪ.tənt/',
        definition: 'Naturally accompanying or associated with high-stakes acquisitions.',
        executiveContext: '"The valuation surge brought a concomitant rise in antitrust regulatory scrutiny."'
      },
      {
        word: 'Bifurcation',
        phonetic: '/ˌbaɪ.fəˈkeɪ.ʃən/',
        definition: 'The division of strategic roadmaps or operational units into two distinct branches.',
        executiveContext: '"We proposed a clear bifurcation between our legacy retail and enterprise cloud divisions."'
      }
    ]
  },
  {
    id: 'leadership',
    title: 'Diplomatic Articulation & Cross-Functional Alignment',
    description: 'Precision vocabulary for resolving cross-departmental friction with tact and authority.',
    wordsCount: 62,
    completion: '90%',
    accent: '#10B981',
    words: [
      {
        word: 'Conciliatory',
        phonetic: '/kənˈsɪl.jə.tər.i/',
        definition: 'Intended to placate, reconcile, or overcome distrust among disparate stakeholders.',
        executiveContext: '"The engineering VP adopted a conciliatory tone during the roadmap dispute."'
      },
      {
        word: 'Meticulous',
        phonetic: '/məˈtɪk.jə.ləs/',
        definition: 'Showing extreme care and attention to subtle legal and technical specifications.',
        executiveContext: '"The ISO compliance audit required meticulous documentation across all microservices."'
      }
    ]
  }
]

export default function ProfessionalDashboard({ profile, onRefreshUser, onLogout, onSwitchPersona, onReturnToLanding, onOpenWordBank }) {
  const [activeTab, setActiveTab] = useState('overview') // 'overview' | 'vocab' | 'sentences' | 'conversations' | 'writing' | 'revision' | 'analytics'
  const [activeTrackIndex, setActiveTrackIndex] = useState(0)
  const [selectedWord, setSelectedWord] = useState(EXECUTIVE_TRACKS[0].words[0])
  const [analytics, setAnalytics] = useState(null)
  const [dailyWord, setDailyWord] = useState(null)
  const [savingMsg, setSavingMsg] = useState('')
  const [refreshKey, setRefreshKey] = useState(0)

  const loadData = useCallback(async () => {
    try {
      const [ov, daily] = await Promise.all([
        backendApi.analytics.getOverview(),
        backendApi.vocab.fetchDailyWords('professional', 4)
      ])
      setAnalytics(ov)
      setDailyWord(daily.wordOfTheDay || null)
    } catch {}
  }, [])

  useEffect(() => {
    loadData()
  }, [loadData, refreshKey])

  const handleUpdated = (updatedUser) => {
    if (updatedUser && onRefreshUser) onRefreshUser(updatedUser)
    setRefreshKey((k) => k + 1)
  }

  const activeTrack = EXECUTIVE_TRACKS[activeTrackIndex]
  const s = analytics?.summary || {
    wordsMastered: profile?.wordsMastered || 0,
    totalWordsLearned: profile?.wordsLearned || 0,
    quizAccuracy: 0,
    completedActivities: 0,
    streak: profile?.streak || 1,
    stars: profile?.stars || 0,
    dueCount: 0,
    masteryPercent: 0
  }

  const handleSaveTalkingPoint = async (wordStr) => {
    setSavingMsg('')
    sounds.playPop()
    try {
      const lookup = await backendApi.vocab.fetchWords({ category: 'professional', search: wordStr, limit: 1 })
      const match = lookup.items?.[0]
      if (match) {
        const res = await backendApi.revision.submitAttempt(match.id, true)
        handleUpdated(res.user)
        setSavingMsg(`Saved "${wordStr}" to your Smart Revision queue! (Next review in ${res.result.intervalDays}d)`)
      } else {
        setSavingMsg(`"${wordStr}" noted in your session talking points.`)
      }
    } catch (err) {
      setSavingMsg(err.message || 'Could not save talking point.')
    }
  }

  const playVoice = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.92
      utterance.pitch = 1.0
      window.speechSynthesis.speak(utterance)
    }
  }

  return (
    <div className="pro-dash-root">
      {/* Background High-Tech Mesh */}
      <div className="pro-dash-grid"></div>

      {/* Top Executive Navigation Bar */}
      <header className="pro-nav-bar">
        <div className="pro-nav-container">
          <div
            className="pro-logo-group"
            onClick={onReturnToLanding}
            style={{ cursor: onReturnToLanding ? 'pointer' : 'default' }}
            title="Return to VocabBridge Landing Page"
          >
            <div className="pro-logo-badge">
              <Briefcase size={18} className="text-cyan" />
            </div>
            <div>
              <div className="pro-logo-text">
                VOCAB-BRIDGE <span className="text-cyan">ENTERPRISE</span>
              </div>
              <div className="pro-tenant-tag">
                <Building2 size={12} />
                <span>{profile?.organization || 'Enterprise Workspace'}</span>
                <span className="dot-sep">•</span>
                <span className="sso-badge">{profile?.authType || 'Corporate SSO'}</span>
              </div>
            </div>
          </div>

          <div className="pro-nav-actions">
            {onReturnToLanding && (
              <button
                type="button"
                onClick={onReturnToLanding}
                className="pro-btn-secondary"
                title="Return to VocabBridge Landing Page"
                style={{ borderColor: 'rgba(0, 240, 255, 0.4)', color: '#00F0FF' }}
              >
                <Compass size={15} />
                <span>Landing Page</span>
              </button>
            )}
            {onOpenWordBank && (
              <button
                type="button"
                onClick={onOpenWordBank}
                className="pro-btn-lexicon"
                title="Search all 350 executive terms and 1,050 total words"
              >
                <Layers size={15} className="text-cyan" />
                <span>Executive Lexicon (350 Terms)</span>
              </button>
            )}

            <div className="pro-user-chip">
              <div className="pro-user-avatar">
                {profile?.name ? profile.name.charAt(0).toUpperCase() : 'P'}
              </div>
              <div className="pro-user-meta">
                <span className="user-name">{profile?.name || 'Executive User'}</span>
                <span className="user-role">{profile?.role || 'Corporate Strategy'}</span>
              </div>
            </div>

            <button
              onClick={onSwitchPersona}
              className="pro-btn-secondary"
              title="Test another login persona UI"
            >
              <RefreshCw size={15} />
              <span>Switch Persona</span>
            </button>

            <button
              onClick={onLogout}
              className="pro-btn-logout"
              title="Log out from corporate session"
            >
              <LogOut size={16} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="pro-dash-main">
        {/* Executive Workspace Navigation Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.55rem', marginBottom: '1.5rem' }}>
          {[
            { id: 'overview', label: 'Executive Overview', icon: Briefcase },
            { id: 'vocab', label: 'Advanced Vocab (L-P-T)', icon: Sparkles },
            { id: 'sentences', label: 'Business Sentences', icon: Layers },
            { id: 'conversations', label: 'Scenarios (6)', icon: MessageSquare },
            { id: 'writing', label: 'Writing Lab', icon: FileText },
            { id: 'revision', label: 'Smart Revision', icon: RotateCcw },
            { id: 'analytics', label: 'Progress Intelligence', icon: BarChart3 }
          ].map((t) => {
            const Icon = t.icon
            const active = activeTab === t.id
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => { sounds.playClick(); setActiveTab(t.id) }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                  padding: '0.55rem 1.05rem', borderRadius: '999px', fontSize: '0.82rem', fontWeight: 700, cursor: 'pointer',
                  border: `1px solid ${active ? '#06B6D4' : 'rgba(255,255,255,0.12)'}`,
                  background: active ? '#06B6D4' : 'rgba(15,23,42,0.75)',
                  color: active ? '#0A0E17' : '#CBD5E1'
                }}
              >
                <Icon size={14} /> {t.label}
              </button>
            )
          })}
        </div>

        {activeTab === 'vocab' && (
          <LearnPracticeTestFlow persona="professional" onProgressUpdated={handleUpdated} />
        )}

        {activeTab === 'sentences' && (
          <DailySentencesPanel persona="professional" onProgressUpdated={handleUpdated} />
        )}

        {activeTab === 'conversations' && (
          <ConversationPractice persona="professional" onProgressUpdated={handleUpdated} />
        )}

        {activeTab === 'writing' && (
          <ProfessionalWritingLab onProgressUpdated={handleUpdated} />
        )}

        {activeTab === 'revision' && (
          <SmartRevisionPanel persona="professional" onProgressUpdated={handleUpdated} />
        )}

        {activeTab === 'analytics' && (
          <ProgressIntelligencePanel persona="professional" refreshKey={refreshKey} onOpenRevision={() => setActiveTab('revision')} />
        )}

        {activeTab === 'overview' && (
        <>
        {/* Executive Header Banner */}
        <section className="pro-exec-banner mb-6">
          <div className="banner-left">
            <div className="banner-badge">
              <ShieldCheck size={14} className="text-cyan" />
              <span>Verified Corporate Workspace • SQLite Persisted</span>
            </div>
            <h1 className="banner-title">
              Executive Intelligence Workspace
            </h1>
            <p className="banner-desc">
              Welcome, <strong>{profile?.name || 'Director'}</strong>. You have learned <strong>{s.totalWordsLearned}</strong> executive terms with <strong>{s.dueCount}</strong> scheduled for revision today.
            </p>
          </div>

          <div className="banner-action-card">
            <div className="card-kpi-row">
              <span className="kpi-score">{s.quizAccuracy}</span>
              <span className="kpi-max">%</span>
            </div>
            <span className="kpi-label">Live Assessment Accuracy</span>
            <div className="kpi-progress-bar">
              <div className="kpi-fill" style={{ width: `${Math.max(4, s.quizAccuracy)}%` }}></div>
            </div>
            <button
              onClick={() => setActiveTab('vocab')}
              className="btn-kpi-drill"
            >
              <Play size={14} fill="currentColor" />
              <span>Start Executive Drill</span>
            </button>
          </div>
        </section>

        {/* 4 Live Database KPI Metrics */}
        <div className="pro-metrics-grid mb-6">
          <div className="pro-stat-card">
            <div className="stat-icon-wrap bg-cyan-dark">
              <TrendingUp size={22} className="text-cyan" />
            </div>
            <div className="stat-content">
              <span className="stat-number">{s.wordsMastered}</span>
              <span className="stat-title">Mastered Executive Terms</span>
              <span className="stat-change text-emerald">{s.totalWordsLearned} total tracked</span>
            </div>
          </div>

          <div className="pro-stat-card">
            <div className="stat-icon-wrap bg-blue-dark">
              <Award size={22} className="text-blue" />
            </div>
            <div className="stat-content">
              <span className="stat-number">{s.quizAccuracy}%</span>
              <span className="stat-title">Assessment Accuracy</span>
              <span className="stat-change text-cyan">{s.completedActivities} activities logged</span>
            </div>
          </div>

          <div className="pro-stat-card">
            <div className="stat-icon-wrap bg-purple-dark">
              <Users size={22} className="text-purple" />
            </div>
            <div className="stat-content">
              <span className="stat-number">{s.streak}d</span>
              <span className="stat-title">Executive Learning Streak</span>
              <span className="stat-change text-emerald">{s.stars} XP earned</span>
            </div>
          </div>

          <div className="pro-stat-card">
            <div className="stat-icon-wrap bg-emerald-dark">
              <Clock size={22} className="text-emerald" />
            </div>
            <div className="stat-content">
              <span className="stat-number">{s.dueCount}</span>
              <span className="stat-title">Terms Due for Revision</span>
              <span className="stat-change text-emerald">{s.masteryPercent}% mastery rate</span>
            </div>
          </div>
        </div>

        {/* Daily Word Usage Engine Card */}
        {dailyWord && (
          <div style={{ marginBottom: '1.75rem' }}>
            <WordUsageCard wordData={dailyWord} persona="professional" isDaily={true} onProgressUpdated={handleUpdated} compact={true} />
          </div>
        )}

        {/* Interactive Executive Tracks and Drill Area */}
        <div className="pro-split-grid">
          {/* Left Column: Curated Executive Tracks */}
          <div className="tracks-column">
            <div className="section-title-row mb-4">
              <h3 className="section-title">
                <Layers size={18} className="text-cyan" />
                <span>Enterprise Vocabulary Tracks</span>
              </h3>
              <span className="badge-track-count">3 Active Tracks</span>
            </div>

            <div className="track-cards-list">
              {EXECUTIVE_TRACKS.map((track, idx) => {
                const isSelected = activeTrackIndex === idx
                return (
                  <div
                    key={track.id}
                    onClick={() => {
                      setActiveTrackIndex(idx)
                      setSelectedWord(track.words[0])
                    }}
                    className={`track-card ${isSelected ? 'active' : ''}`}
                    style={{
                      borderColor: isSelected ? track.accent : 'rgba(255, 255, 255, 0.08)'
                    }}
                  >
                    <div className="track-header">
                      <h4 className="track-name">{track.title}</h4>
                      <span className="track-pill" style={{ color: track.accent }}>
                        {track.completion} Mastered
                      </span>
                    </div>
                    <p className="track-desc">{track.description}</p>
                    <div className="track-footer">
                      <span className="track-words">{track.wordsCount} Business Terms</span>
                      <span className="track-select-hint">
                        {isSelected ? 'Currently Viewing' : 'Select Track →'}
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right Column: High-Stakes Scenario Simulator */}
          <div className="scenario-column">
            <div className="section-title-row mb-4">
              <h3 className="section-title">
                <Sparkles size={18} className="text-cyan" />
                <span>Executive Scenario & Lexicon Focus</span>
              </h3>
            </div>

            <div className="pro-scenario-card">
              <div className="word-hero-header">
                <div>
                  <span className="word-track-indicator">
                    Track: {activeTrack.title}
                  </span>
                  <h2 className="focus-word">{selectedWord.word}</h2>
                  <span className="word-phonetic">{selectedWord.phonetic}</span>
                </div>

                <button
                  onClick={() => playVoice(selectedWord.word)}
                  className="btn-pronounce-pro"
                  title="Listen to Executive Pronunciation"
                >
                  <Volume2 size={20} />
                  <span>Pronounce</span>
                </button>
              </div>

              <div className="word-definition-box">
                <span className="def-label">Definition:</span>
                <p className="def-text">{selectedWord.definition}</p>
              </div>

              <div className="word-scenario-box">
                <div className="scenario-header">
                  <FileText size={16} className="text-cyan" />
                  <span>Executive Boardroom Context:</span>
                </div>
                <p className="scenario-quote">{selectedWord.executiveContext}</p>
              </div>

              <div className="other-words-row">
                <span className="other-label">More in this track:</span>
                {activeTrack.words.map((w) => (
                  <button
                    key={w.word}
                    onClick={() => setSelectedWord(w)}
                    className={`btn-word-pill ${selectedWord.word === w.word ? 'active' : ''}`}
                  >
                    {w.word}
                  </button>
                ))}
              </div>

              <div className="pro-action-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.6rem' }}>
                <button
                  onClick={() => handleSaveTalkingPoint(selectedWord.word)}
                  className="btn-action-primary"
                >
                  <CheckCircle2 size={16} />
                  <span>Save to Smart Revision & Talking Points</span>
                </button>
                {savingMsg && (
                  <span style={{ fontSize: '0.82rem', color: '#6EE7B7', fontWeight: 600 }}>{savingMsg}</span>
                )}
              </div>
            </div>
          </div>
        </div>
        </>
        )}
      </main>

      <style>{`
        .pro-dash-root {
          min-height: 100vh;
          background-color: #0A0E17;
          color: #E2E8F0;
          font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif;
          position: relative;
        }

        .pro-dash-grid {
          position: fixed;
          inset: 0;
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.02) 1px, transparent 1px);
          background-size: 32px 32px;
          pointer-events: none;
        }

        .pro-nav-bar {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(11, 15, 25, 0.88);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          padding: 12px 24px;
        }

        .pro-nav-container {
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 16px;
        }

        .pro-logo-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .pro-logo-badge {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: rgba(6, 182, 212, 0.12);
          border: 1px solid rgba(6, 182, 212, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .pro-logo-text {
          font-size: 1rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          color: #FFFFFF;
        }

        .pro-tenant-tag {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          color: #94A3B8;
          margin-top: 2px;
        }

        .dot-sep {
          color: #475569;
        }

        .sso-badge {
          color: #00F0FF;
          font-weight: 600;
        }

        .pro-nav-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .pro-user-chip {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255, 255, 255, 0.05);
          padding: 6px 14px;
          border-radius: 999px;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .pro-user-avatar {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: #0284C7;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 0.85rem;
        }

        .pro-user-meta {
          display: flex;
          flex-direction: column;
        }

        .user-name {
          font-size: 0.85rem;
          font-weight: 700;
          line-height: 1.2;
        }

        .user-role {
          font-size: 0.7rem;
          color: #64748B;
        }

        .pro-btn-secondary {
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

        .pro-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.08);
          color: #FFFFFF;
        }

        .pro-btn-logout {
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

        .pro-btn-logout:hover {
          background: rgba(239, 68, 68, 0.2);
        }

        .pro-dash-main {
          max-width: 1280px;
          margin: 0 auto;
          padding: 32px 24px 80px 24px;
          position: relative;
          z-index: 2;
        }

        .pro-exec-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.9) 0%, rgba(15, 23, 42, 0.9) 100%);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 32px;
          gap: 24px;
          flex-wrap: wrap;
        }

        .banner-left {
          flex: 1;
          min-width: 300px;
        }

        .banner-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 12px;
          border-radius: 999px;
          background: rgba(6, 182, 212, 0.12);
          border: 1px solid rgba(6, 182, 212, 0.25);
          font-size: 0.75rem;
          font-weight: 700;
          color: #00F0FF;
          margin-bottom: 12px;
        }

        .banner-title {
          font-size: 1.9rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 8px;
        }

        .banner-desc {
          font-size: 0.95rem;
          color: #94A3B8;
          line-height: 1.5;
        }

        .banner-action-card {
          background: rgba(11, 15, 25, 0.8);
          border: 1px solid rgba(0, 240, 255, 0.2);
          border-radius: 16px;
          padding: 20px 24px;
          min-width: 240px;
          text-align: center;
        }

        .card-kpi-row {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 4px;
        }

        .kpi-score {
          font-size: 2.2rem;
          font-weight: 800;
          color: #00F0FF;
        }

        .kpi-max {
          font-size: 1rem;
          color: #64748B;
        }

        .kpi-label {
          font-size: 0.8rem;
          color: #94A3B8;
          display: block;
          margin-bottom: 10px;
        }

        .kpi-progress-bar {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 999px;
          overflow: hidden;
          margin-bottom: 14px;
        }

        .kpi-fill {
          height: 100%;
          background: linear-gradient(90deg, #0284C7, #00F0FF);
          border-radius: 999px;
        }

        .btn-kpi-drill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 16px;
          border-radius: 8px;
          border: none;
          background: #0284C7;
          color: #FFFFFF;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-kpi-drill:hover {
          background: #0369A1;
        }

        .pro-metrics-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 16px;
        }

        .pro-stat-card {
          background: rgba(17, 24, 39, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 16px;
          padding: 20px;
          display: flex;
          align-items: flex-start;
          gap: 16px;
        }

        .stat-icon-wrap {
          width: 48px;
          height: 48px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .bg-cyan-dark { background: rgba(6, 182, 212, 0.12); }
        .bg-blue-dark { background: rgba(59, 130, 246, 0.12); }
        .bg-purple-dark { background: rgba(168, 85, 247, 0.12); }
        .bg-emerald-dark { background: rgba(16, 185, 129, 0.12); }

        .stat-number {
          font-size: 1.6rem;
          font-weight: 800;
          color: #FFFFFF;
          display: block;
          line-height: 1.2;
        }

        .stat-title {
          font-size: 0.85rem;
          color: #94A3B8;
          display: block;
          margin-top: 2px;
        }

        .stat-change {
          font-size: 0.75rem;
          font-weight: 600;
          display: block;
          margin-top: 6px;
        }

        .pro-split-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 24px;
        }

        .section-title-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .section-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 1.1rem;
          font-weight: 700;
          color: #FFFFFF;
        }

        .badge-track-count {
          font-size: 0.75rem;
          color: #94A3B8;
          background: rgba(255, 255, 255, 0.05);
          padding: 2px 10px;
          border-radius: 999px;
        }

        .track-cards-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .track-card {
          background: rgba(17, 24, 39, 0.75);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 20px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .track-card:hover {
          background: rgba(30, 41, 59, 0.75);
          transform: translateY(-1px);
        }

        .track-card.active {
          background: rgba(30, 41, 59, 0.9);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        }

        .track-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 8px;
        }

        .track-name {
          font-size: 0.98rem;
          font-weight: 700;
          color: #FFFFFF;
        }

        .track-pill {
          font-size: 0.75rem;
          font-weight: 700;
        }

        .track-desc {
          font-size: 0.85rem;
          color: #94A3B8;
          line-height: 1.4;
          margin-bottom: 12px;
        }

        .track-footer {
          display: flex;
          justify-content: space-between;
          font-size: 0.75rem;
          color: #64748B;
        }

        .track-select-hint {
          color: #00F0FF;
          font-weight: 600;
        }

        .pro-scenario-card {
          background: rgba(17, 24, 39, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 18px;
          padding: 28px;
        }

        .word-hero-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .word-track-indicator {
          font-size: 0.75rem;
          color: #00F0FF;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          display: block;
          margin-bottom: 4px;
        }

        .focus-word {
          font-size: 2.2rem;
          font-weight: 800;
          color: #FFFFFF;
          line-height: 1.1;
        }

        .word-phonetic {
          font-size: 0.9rem;
          color: #94A3B8;
          font-family: monospace;
        }

        .btn-pronounce-pro {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 14px;
          border-radius: 8px;
          border: 1px solid rgba(0, 240, 255, 0.3);
          background: rgba(0, 240, 255, 0.08);
          color: #00F0FF;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-pronounce-pro:hover {
          background: rgba(0, 240, 255, 0.18);
        }

        .word-definition-box {
          background: rgba(11, 15, 25, 0.6);
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 16px;
        }

        .def-label {
          font-size: 0.75rem;
          text-transform: uppercase;
          color: #64748B;
          font-weight: 700;
          display: block;
          margin-bottom: 4px;
        }

        .def-text {
          font-size: 0.95rem;
          color: #E2E8F0;
          line-height: 1.4;
        }

        .word-scenario-box {
          background: rgba(6, 182, 212, 0.06);
          border: 1px solid rgba(6, 182, 212, 0.2);
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 20px;
        }

        .scenario-header {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          font-weight: 700;
          color: #00F0FF;
          margin-bottom: 8px;
        }

        .scenario-quote {
          font-size: 0.95rem;
          color: #E0F2FE;
          font-style: italic;
          line-height: 1.5;
        }

        .other-words-row {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 24px;
        }

        .other-label {
          font-size: 0.8rem;
          color: #64748B;
        }

        .btn-word-pill {
          padding: 6px 12px;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(255, 255, 255, 0.05);
          color: #CBD5E1;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
        }

        .btn-word-pill.active {
          border-color: #00F0FF;
          background: rgba(0, 240, 255, 0.12);
          color: #00F0FF;
        }

        .btn-action-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #0284C7 0%, #0369A1 100%);
          color: #FFFFFF;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
        }

        .btn-action-primary:hover {
          background: #0284C7;
        }

        .text-cyan { color: #00F0FF; }
        .text-blue { color: #38BDF8; }
        .text-purple { color: #A855F7; }
        .text-emerald { color: #10B981; }

        .mb-4 { margin-bottom: 16px; }
        .mb-6 { margin-bottom: 24px; }

        @media (max-width: 900px) {
          .pro-split-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
