import React, { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import UspHeroSection from './components/UspHeroSection'
import WhyChooseVocabBridge from './components/WhyChooseVocabBridge'
import UserJourneyFlow from './components/UserJourneyFlow'
import ModeDetailModal from './components/ModeDetailModal'
import InteractivePlayground from './components/InteractivePlayground'
import ComparisonMatrix from './components/ComparisonMatrix'
import Footer from './components/Footer'

// Persona Components
import KidsLogin from './components/kids/KidsLogin'
import KidsDashboard from './components/kids/KidsDashboard'
import NormalLogin from './components/auth/NormalLogin'
import NormalDashboard from './components/normal/NormalDashboard'
import ProfessionalLogin from './components/auth/ProfessionalLogin'
import ProfessionalDashboard from './components/professional/ProfessionalDashboard'

// Authentication and Backend Modals
import AuthModal from './components/auth/AuthModal'
import WordBankModal from './components/WordBankModal'
import backendApi from './services/backendApi'

import { sounds } from './utils/soundEffects'
import {
  ArrowLeft,
  Sparkles,
  Gamepad2,
  User,
  Briefcase,
  RefreshCw,
  Layers,
  BookOpen,
  Lock,
  Zap,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react'

export default function App() {
  // 'landing' for main VocabBridge presentation, or 'persona' for specific learning experience mode
  const [currentView, setCurrentView] = useState(() => {
    return localStorage.getItem('vocab_current_view') || 'landing'
  })

  // 'kid' | 'normal' | 'professional'
  const [activePersona, setActivePersona] = useState(() => {
    return localStorage.getItem('active_persona') || 'normal'
  })

  const [userSession, setUserSession] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeModalMode, setActiveModalMode] = useState(null) // 'kids' | 'adults' | 'professionals' | null
  const [currentPage, setCurrentPage] = useState('home')

  // Auth Modal & Word Bank Modal States
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authModalMode, setAuthModalMode] = useState('signin') // 'signin' | 'signup'
  const [authModalPersona, setAuthModalPersona] = useState('normal')
  const [wordBankModalOpen, setWordBankModalOpen] = useState(false)

  // Verify and hydrate persistent session from real SQLite backend on mount
  useEffect(() => {
    let active = true
    const initSession = async () => {
      try {
        const verifiedUser = await backendApi.auth.fetchMe()
        if (!active) return
        if (verifiedUser) {
          setUserSession(verifiedUser)
          if (verifiedUser.persona) {
            setActivePersona(verifiedUser.persona)
          }
        } else {
          setUserSession(null)
        }
      } catch (e) {
        console.warn('Could not verify session with backend', e)
        const cached = backendApi.auth.getCurrentSession()
        if (active && cached?.user) {
          setUserSession(cached.user)
          setActivePersona(cached.user.persona || 'normal')
        }
      } finally {
        if (active) setLoading(false)
      }
    }
    initSession()
    return () => { active = false }
  }, [])

  // Normalize persona ids
  const normalizePersonaId = (id) => {
    if (id === 'kids') return 'kid'
    if (id === 'adults') return 'normal'
    if (id === 'professionals') return 'professional'
    return id
  }

  const handleSelectPersona = (rawPersonaId) => {
    const personaId = normalizePersonaId(rawPersonaId)
    // CRITICAL: Strict profile-based authorization — Kids cannot enter Adult or Professional modes
    if (userSession && userSession.persona === 'kid' && personaId !== 'kid') {
      sounds.playBoing()
      return
    }

    sounds.playClick()
    setActivePersona(personaId)
    localStorage.setItem('active_persona', personaId)
    setCurrentView('persona')
    localStorage.setItem('vocab_current_view', 'persona')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectPage = (pageId) => {
    sounds.playClick()
    setCurrentPage(pageId)

    if (pageId === 'home' || pageId === 'landing') {
      setCurrentView('landing')
      localStorage.setItem('vocab_current_view', 'landing')
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (pageId === 'usp') {
      setCurrentView('landing')
      localStorage.setItem('vocab_current_view', 'landing')
      setTimeout(() => {
        const el = document.getElementById('usp-section')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    } else if (pageId === 'journey') {
      setCurrentView('landing')
      localStorage.setItem('vocab_current_view', 'landing')
      setTimeout(() => {
        const el = document.getElementById('journey-section')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    } else if (pageId === 'practice') {
      setCurrentView('landing')
      localStorage.setItem('vocab_current_view', 'landing')
      setTimeout(() => {
        const el = document.getElementById('practice-section')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    } else if (pageId === 'comparison') {
      setCurrentView('landing')
      localStorage.setItem('vocab_current_view', 'landing')
      setTimeout(() => {
        const el = document.getElementById('comparison')
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    } else if (pageId === 'dashboard') {
      if (userSession) {
        setCurrentView('persona')
        localStorage.setItem('vocab_current_view', 'persona')
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        handleOpenAuth('signin', activePersona)
      }
    }
  }

  // Open Unified Auth Modal
  const handleOpenAuth = (mode = 'signin', persona = activePersona) => {
    sounds.playClick()
    setAuthModalMode(mode)
    setAuthModalPersona(persona)
    setAuthModalOpen(true)
  }

  // Open 1000+ Word Bank Modal
  const handleOpenWordBank = () => {
    sounds.playPop()
    setWordBankModalOpen(true)
  }

  const handleLoginSuccess = (profile) => {
    const persona = profile.persona || activePersona
    const enrichedProfile = { ...profile, persona }
    setUserSession(enrichedProfile)
    setActivePersona(persona)
    localStorage.setItem('active_persona', persona)
    setCurrentView('persona')
    localStorage.setItem('vocab_current_view', 'persona')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleUpdateProfile = async (updatedProfile) => {
    try {
      const fresh = await backendApi.auth.updateProfile(updatedProfile)
      setUserSession(fresh)
    } catch {
      setUserSession((prev) => ({ ...(prev || {}), ...updatedProfile }))
    }
  }

  const handleRefreshUser = async (maybeUser) => {
    if (maybeUser && maybeUser.id) {
      setUserSession(maybeUser)
      return
    }
    try {
      const fresh = await backendApi.auth.fetchMe()
      if (fresh) setUserSession(fresh)
    } catch {}
  }

  const handleLogout = async () => {
    sounds.playClick()
    await backendApi.auth.logout()
    setUserSession(null)
    setActivePersona('normal')
    localStorage.setItem('active_persona', 'normal')
    setCurrentView('landing')
    localStorage.setItem('vocab_current_view', 'landing')
    setCurrentPage('home')
  }

  const handleBackToOverview = () => {
    sounds.playClick()
    setCurrentView('landing')
    localStorage.setItem('vocab_current_view', 'landing')
    setCurrentPage('home')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleOpenModeModal = (modeId) => {
    setActiveModalMode(modeId)
  }

  const handleCloseModeModal = () => {
    setActiveModalMode(null)
  }

  const handleLaunchModeFromModal = (modeId) => {
    setActiveModalMode(null)
    handleSelectPersona(modeId)
  }

  if (loading) {
    return (
      <div className="app-loading-screen">
        <div className="spinner-glow"></div>
        <h2 className="loading-title">Initializing VocabBridge Platform...</h2>
        <p className="loading-sub">Connecting learning experiences for Kids, Adults & Professionals</p>
      </div>
    )
  }

  const isKidLoggedIn = Boolean(userSession && userSession.persona === 'kid')
  const effectiveView = currentView
  const effectivePersona = (userSession && userSession.persona) ? userSession.persona : activePersona

  return (
    <div className={`app-root ${effectiveView === 'persona' ? `theme-${effectivePersona}` : 'theme-landing'}`}>
      
      {/* Background Animated Sky when in Kids Mode */}
      {effectiveView === 'persona' && effectivePersona === 'kid' && (
        <div className="sky-backdrop"></div>
      )}

      {/* Global Navigation Bar - Always visible on Landing Page, or for all users who want top navigation */}
      {(effectiveView === 'landing' || !isKidLoggedIn) && (
        <Navbar
          currentPage={currentPage}
          onSelectPage={handleSelectPage}
          activePersona={effectivePersona}
          onSelectPersona={handleSelectPersona}
          userSession={userSession}
          onOpenModeModal={handleOpenModeModal}
          onOpenAuth={handleOpenAuth}
          onOpenWordBank={handleOpenWordBank}
          onLogout={handleLogout}
        />
      )}

      {/* ========================================================
          VIEW 1: LANDING & USP PRESENTATION VIEW (Always preserved and accessible)
         ======================================================== */}
      {effectiveView === 'landing' && (
        <main className="landing-view-flow page-fade-in">
          
          {/* Section 1: USP Hero Section */}
          <UspHeroSection
            onSelectPersona={handleSelectPersona}
            onOpenModeModal={handleOpenModeModal}
            onExploreLearningPath={() => {
              const el = document.getElementById('journey-section')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
            onDiscoverVocabBridge={() => {
              const el = document.getElementById('usp-section')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
          />

          {/* Section 2: Why Choose VocabBridge? 6-Feature USP Grid */}
          <WhyChooseVocabBridge />

          {/* Section 3: User Journey Flow */}
          <UserJourneyFlow
            onSelectPersona={handleSelectPersona}
            onLaunchJourney={handleSelectPersona}
          />

          {/* Section 4: Interactive Practice Playground (Powered by 1,050 Word DB) */}
          <section id="practice-section" className="practice-wrapper-section">
            <InteractivePlayground onOpenWordBank={handleOpenWordBank} />
          </section>

          {/* Section 5: Traditional Apps vs VocabBridge Comparison Matrix */}
          <ComparisonMatrix />

          {/* Footer */}
          <Footer onSelectPage={handleSelectPage} />

          {/* Mode Detail Dialog Modal (when triggered) */}
          {activeModalMode && (
            <ModeDetailModal
              modeId={activeModalMode}
              onClose={handleCloseModeModal}
              onLaunchMode={handleLaunchModeFromModal}
            />
          )}
        </main>
      )}

      {/* ========================================================
          VIEW 2: SPECIFIC PERSONA LEARNING EXPERIENCE VIEW
         ======================================================== */}
      {effectiveView === 'persona' && (
        <div className="persona-experience-container page-fade-in">
          
          {/* Top Persona Bar */}
          <div className="persona-quick-switcher-bar">
            <div className="container switcher-bar-inner">
              <button
                type="button"
                onClick={handleBackToOverview}
                className="btn-back-overview"
                id="btn-return-landing-top"
              >
                <ArrowLeft size={16} />
                <span>Return to VocabBridge Landing Page</span>
              </button>

              <div className="mode-tabs-pill">
                <span className="mode-tabs-label">Active Experience:</span>
                
                <button
                  type="button"
                  onClick={() => handleSelectPersona('kid')}
                  className={`btn-mode-tab ${effectivePersona === 'kid' ? 'tab-active-kid' : ''}`}
                >
                  <Gamepad2 size={14} />
                  <span>Kids Mode (350)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectPersona('normal')}
                  className={`btn-mode-tab ${effectivePersona === 'normal' ? 'tab-active-adult' : ''}`}
                >
                  <User size={14} />
                  <span>Adults Mode (350)</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectPersona('professional')}
                  className={`btn-mode-tab ${effectivePersona === 'professional' ? 'tab-active-pro' : ''}`}
                >
                  <Briefcase size={14} />
                  <span>Professionals (350)</span>
                </button>
              </div>

              {/* Word Bank Quick Launch from Persona Switcher */}
              <button
                type="button"
                onClick={handleOpenWordBank}
                className="btn-open-wordbank-switcher"
                title="Browse full 1,050 word database"
              >
                <BookOpen size={14} />
                <span>1,000+ Word Bank</span>
              </button>
            </div>
          </div>

          {/* Pre-login Auth Gate Notice Banner (when not logged in) */}
          {!userSession && (
            <div className="auth-required-gate-banner">
              <div className="container gate-banner-inner">
                <div className="gate-banner-left">
                  <div className="gate-icon-badge">
                    <Lock size={18} className="text-amber" />
                  </div>
                  <div>
                    <strong className="gate-title">Authentication Portal</strong>
                    <p className="gate-desc">
                      Sign in or create an account to access personalized dashboards, save your streaks, and track all 1,000+ words.
                    </p>
                  </div>
                </div>

                <div className="gate-banner-actions">
                  <button
                    type="button"
                    onClick={() => handleOpenAuth('signin', effectivePersona)}
                    className="btn btn-primary btn-sm btn-gate-signin"
                  >
                    <span>Sign In to Your Account</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenAuth('signup', effectivePersona)}
                    className="btn btn-secondary btn-sm btn-gate-signup"
                  >
                    <span>Create New Account</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Persona Body */}
          <div className="persona-view-content">
            {effectivePersona === 'kid' && (
              userSession && userSession.persona === 'kid' ? (
                <KidsDashboard
                  profile={userSession}
                  onUpdateProfile={handleUpdateProfile}
                  onRefreshUser={handleRefreshUser}
                  onLogout={handleLogout}
                  onReturnToLanding={handleBackToOverview}
                  onOpenWordBank={handleOpenWordBank}
                />
              ) : (
                <KidsLogin
                  onLoginSuccess={handleLoginSuccess}
                  onReturnToLanding={handleBackToOverview}
                />
              )
            )}

            {effectivePersona === 'normal' && (
              userSession && userSession.persona === 'normal' ? (
                <NormalDashboard
                  profile={userSession}
                  onRefreshUser={handleRefreshUser}
                  onLogout={handleLogout}
                  onSwitchPersona={() => handleLogout()}
                  onReturnToLanding={handleBackToOverview}
                  onOpenWordBank={handleOpenWordBank}
                />
              ) : (
                <NormalLogin
                  onLoginSuccess={handleLoginSuccess}
                  onReturnToLanding={handleBackToOverview}
                />
              )
            )}

            {effectivePersona === 'professional' && (
              userSession && userSession.persona === 'professional' ? (
                <ProfessionalDashboard
                  profile={userSession}
                  onRefreshUser={handleRefreshUser}
                  onLogout={handleLogout}
                  onSwitchPersona={() => handleLogout()}
                  onReturnToLanding={handleBackToOverview}
                  onOpenWordBank={handleOpenWordBank}
                />
              ) : (
                <ProfessionalLogin
                  onLoginSuccess={handleLoginSuccess}
                  onReturnToLanding={handleBackToOverview}
                />
              )
            )}
          </div>
        </div>
      )}

      {/* Floating 1,000+ Word Bank Trigger Button - Hidden when logged in as kid */}
      {!isKidLoggedIn && (
        <button
          type="button"
          onClick={handleOpenWordBank}
          className="floating-wordbank-btn"
          title="Open the 1,050 Word Backend Database & Lexicon"
        >
          <div className="floating-btn-icon">
            <BookOpen size={20} />
          </div>
          <div className="floating-btn-text">
            <span className="floating-btn-title">1,000+ Word Bank</span>
            <span className="floating-btn-sub">1,050 Words in Backend</span>
          </div>
          <span className="floating-count-badge">1,050</span>
        </button>
      )}

      {/* Master Authentication Modal */}
      {authModalOpen && (
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          initialMode={authModalMode}
          initialPersona={effectivePersona}
          onAuthSuccess={handleLoginSuccess}
        />
      )}

      {/* 1,000+ Word Bank Explorer Modal */}
      {wordBankModalOpen && (
        <WordBankModal
          isOpen={wordBankModalOpen}
          onClose={() => setWordBankModalOpen(false)}
          activeUserId={userSession?.id}
          persona={effectivePersona}
          isKidLocked={isKidLoggedIn}
        />
      )}

      <style>{`
        .app-root {
          min-height: 100vh;
          position: relative;
          transition: background-color 0.3s ease;
        }

        .theme-landing {
          background-color: #F8FAFC;
          color: #0F172A;
        }

        .theme-kid {
          background-color: #F0F8FF;
        }

        .theme-normal {
          background-color: #0F172A;
          color: #F8FAFC;
        }

        .theme-professional {
          background-color: #0A0E17;
          color: #E2E8F0;
        }

        /* Loading */
        .app-loading-screen {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #0F172A;
          color: #FFFFFF;
          padding: 2rem;
          text-align: center;
        }

        .spinner-glow {
          width: 54px;
          height: 54px;
          border: 4px solid rgba(99, 102, 241, 0.2);
          border-top-color: #6366F1;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
          margin-bottom: 1.25rem;
        }

        .loading-title {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 800;
          color: #F8FAFC;
          margin-bottom: 0.5rem;
        }

        .loading-sub {
          font-size: 0.9rem;
          color: #94A3B8;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        /* Practice section wrapper */
        .practice-wrapper-section {
          padding: 5rem 0;
          background: #FFFFFF;
        }

        /* Persona Switcher Bar inside Persona View */
        .persona-quick-switcher-bar {
          background: rgba(15, 23, 42, 0.92);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          padding: 0.75rem 0;
          position: sticky;
          top: 72px;
          z-index: 90;
        }

        .switcher-bar-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .btn-back-overview {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: var(--radius-pill);
          color: #FFFFFF;
          padding: 0.45rem 1rem;
          font-size: 0.825rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-back-overview:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .btn-open-wordbank-switcher {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(99, 102, 241, 0.2);
          border: 1px solid rgba(99, 102, 241, 0.4);
          border-radius: var(--radius-pill);
          color: #C7D2FE;
          padding: 0.45rem 0.95rem;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-open-wordbank-switcher:hover {
          background: #6366F1;
          color: #FFFFFF;
        }

        .mode-tabs-pill {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(255, 255, 255, 0.05);
          padding: 4px;
          border-radius: 9999px;
        }

        .mode-tabs-label {
          font-size: 0.75rem;
          font-weight: 700;
          color: #64748B;
          margin-left: 0.5rem;
          margin-right: 0.25rem;
        }

        .btn-mode-tab {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.4rem 0.85rem;
          border-radius: 9999px;
          border: none;
          background: transparent;
          color: #94A3B8;
          font-size: 0.775rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .tab-active-kid {
          background: #FF6B6B;
          color: #FFFFFF;
        }

        .tab-active-adult {
          background: #6366F1;
          color: #FFFFFF;
        }

        .tab-active-pro {
          background: #0284C7;
          color: #FFFFFF;
        }

        /* Pre-login Auth Gate Notice Banner */
        .auth-required-gate-banner {
          background: rgba(245, 158, 11, 0.12);
          border-bottom: 1px solid rgba(245, 158, 11, 0.3);
          padding: 0.85rem 0;
        }

        .gate-banner-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }

        .gate-banner-left {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .gate-icon-badge {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: rgba(245, 158, 11, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .gate-title {
          display: block;
          font-size: 0.9rem;
          font-weight: 800;
          color: #FDE68A;
        }

        .gate-desc {
          font-size: 0.8rem;
          color: #CBD5E1;
          margin: 0;
        }

        .gate-banner-actions {
          display: flex;
          gap: 0.5rem;
        }

        .btn-gate-signin {
          padding: 0.45rem 1rem;
          font-size: 0.825rem;
          border-radius: 9999px;
        }

        .btn-gate-signup {
          padding: 0.45rem 1rem;
          font-size: 0.825rem;
          border-radius: 9999px;
          background: rgba(255, 255, 255, 0.1);
          color: #FFFFFF;
        }

        /* Floating Word Bank Button */
        .floating-wordbank-btn {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 999;
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 9999px;
          padding: 0.65rem 1.15rem 0.65rem 0.85rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          color: #FFFFFF;
          box-shadow: 0 10px 25px -5px rgba(79, 70, 229, 0.5), 0 0 20px rgba(99, 102, 241, 0.3);
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .floating-wordbank-btn:hover {
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 16px 35px -5px rgba(79, 70, 229, 0.6), 0 0 30px rgba(99, 102, 241, 0.5);
        }

        .floating-btn-icon {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .floating-btn-text {
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .floating-btn-title {
          font-size: 0.825rem;
          font-weight: 800;
          line-height: 1.1;
        }

        .floating-btn-sub {
          font-size: 0.685rem;
          color: #C7D2FE;
        }

        .floating-count-badge {
          background: #10B981;
          color: #FFFFFF;
          font-size: 0.725rem;
          font-weight: 800;
          padding: 0.2rem 0.5rem;
          border-radius: 9999px;
          box-shadow: 0 2px 6px rgba(16, 185, 129, 0.4);
        }

        @media (max-width: 768px) {
          .floating-btn-text {
            display: none;
          }
          .floating-wordbank-btn {
            padding: 0.65rem;
          }
        }
      `}</style>
    </div>
  )
}
