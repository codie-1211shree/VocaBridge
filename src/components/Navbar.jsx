import React, { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  LayoutDashboard,
  Compass,
  Layers,
  Zap,
  Gamepad2,
  User,
  Briefcase,
  ChevronDown,
  Menu,
  X
} from 'lucide-react'
import { sounds } from '../utils/soundEffects'

export default function Navbar({
  currentPage,
  onSelectPage,
  activePersona,
  onSelectPersona,
  userSession,
  onOpenModeModal,
  onOpenAuth,
  onOpenWordBank,
  onLogout
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [personaDropdownOpen, setPersonaDropdownOpen] = useState(false)
  const [userMenuOpen, setUserMenuOpen] = useState(false)

  const handleNavClick = (pageId) => {
    sounds.playClick()
    setMobileMenuOpen(false)
    setPersonaDropdownOpen(false)
    setUserMenuOpen(false)
    if (onSelectPage) onSelectPage(pageId)
  }

  const handlePersonaClick = (personaId) => {
    sounds.playPop()
    setMobileMenuOpen(false)
    setPersonaDropdownOpen(false)
    setUserMenuOpen(false)
    if (onSelectPersona) onSelectPersona(personaId)
  }

  return (
    <header className="sticky-nav">
      <div className="container">
        <nav className="nav-wrapper">
          
          {/* Logo - Navigates to Landing Page */}
          <a
            href="#"
            onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
            className="logo"
            aria-label="VocabBridge Landing Page"
            title="Return to VocabBridge Landing Page"
          >
            <div className="logo-icon-wrapper">
              <BookOpen className="logo-icon" size={20} />
            </div>
            <div className="logo-text-group">
              <span className="logo-text">
                Vocab<span className="logo-highlight">Bridge</span>
              </span>
              <span className="logo-tagline-sub">3 Learning Journeys</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="nav-links desktop-only">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`nav-tab-btn btn-nav-landing-highlight ${currentPage === 'home' ? 'active' : ''}`}
              title="Return to VocabBridge Platform Landing Page"
              id="nav-link-landing-page"
            >
              <Compass size={15} />
              <span>Landing Page</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('usp')}
              className={`nav-tab-btn ${currentPage === 'usp' ? 'active' : ''}`}
            >
              <Zap size={15} />
              <span>Why VocabBridge</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('journey')}
              className={`nav-tab-btn ${currentPage === 'journey' ? 'active' : ''}`}
            >
              <Sparkles size={15} />
              <span>User Journey</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('practice')}
              className={`nav-tab-btn ${currentPage === 'practice' ? 'active' : ''}`}
            >
              <Layers size={15} />
              <span>Practice Playground</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('comparison')}
              className={`nav-tab-btn ${currentPage === 'comparison' ? 'active' : ''}`}
            >
              <BookOpen size={15} />
              <span>Comparison</span>
            </button>

            {/* 1,000+ Word Bank Direct Trigger */}
            <button
              type="button"
              onClick={() => {
                sounds.playPop()
                if (onOpenWordBank) onOpenWordBank()
              }}
              className="nav-tab-btn btn-nav-wordbank-highlight"
              title="Open the 1,050+ Word Backend Database & Lexicon"
            >
              <BookOpen size={15} className="text-indigo" />
              <span>1,000+ Word Bank</span>
              <span className="nav-word-count-badge">1,050 Words</span>
            </button>
          </div>

          {/* Mode Switcher Dropdown & Main Action CTA */}
          <div className="nav-actions desktop-only">
            
            {/* Mode Switcher Pill */}
            <div className="persona-nav-pill-wrapper">
              <button
                type="button"
                onClick={() => setPersonaDropdownOpen(!personaDropdownOpen)}
                className="btn-persona-nav-pill"
                title="Switch Learning Experience Mode"
              >
                {activePersona === 'kid' && (
                  <>
                    <span className="mode-dot dot-kid"></span>
                    <span className="mode-name">Kids Mode</span>
                  </>
                )}
                {activePersona === 'normal' && (
                  <>
                    <span className="mode-dot dot-adult"></span>
                    <span className="mode-name">Adults Mode</span>
                  </>
                )}
                {activePersona === 'professional' && (
                  <>
                    <span className="mode-dot dot-pro"></span>
                    <span className="mode-name">Professionals Mode</span>
                  </>
                )}
                <ChevronDown size={14} className={`dropdown-chevron ${personaDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {personaDropdownOpen && (
                <div className="persona-dropdown-menu">
                  <div className="dropdown-label">Explore Specialized Modes:</div>
                  
                  <button
                    type="button"
                    onClick={() => handlePersonaClick('kid')}
                    className={`dropdown-item ${activePersona === 'kid' ? 'item-active' : ''}`}
                  >
                    <div className="dropdown-item-icon bg-kid-soft">
                      <Gamepad2 size={16} className="text-kid" />
                    </div>
                    <div className="dropdown-item-text">
                      <strong className="item-title">Kids Mode</strong>
                      <span className="item-sub">Ages 3-12 • 350 Adventure Words</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePersonaClick('normal')}
                    className={`dropdown-item ${activePersona === 'normal' ? 'item-active' : ''}`}
                  >
                    <div className="dropdown-item-icon bg-adult-soft">
                      <User size={16} className="text-adult" />
                    </div>
                    <div className="dropdown-item-text">
                      <strong className="item-title">Adults Mode</strong>
                      <span className="item-sub">Everyday Fluency • 350 Rich Terms</span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handlePersonaClick('professional')}
                    className={`dropdown-item ${activePersona === 'professional' ? 'item-active' : ''}`}
                  >
                    <div className="dropdown-item-icon bg-pro-soft">
                      <Briefcase size={16} className="text-pro" />
                    </div>
                    <div className="dropdown-item-text">
                      <strong className="item-title">Professionals Mode</strong>
                      <span className="item-sub">Executive & Corporate • 350 Terms</span>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Authenticated State vs Guest Login State */}
            {userSession ? (
              <div className="user-profile-nav-wrapper">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="btn-user-profile-badge"
                  title="My Account & Profile"
                >
                  <div className="nav-user-avatar">
                    {userSession.avatar || (userSession.name ? userSession.name.charAt(0).toUpperCase() : 'U')}
                  </div>
                  <div className="nav-user-info-text">
                    <span className="nav-user-name">{userSession.name || 'Learner'}</span>
                    <span className="nav-user-role">
                      {activePersona === 'kid' ? 'Kids Hero' : (activePersona === 'professional' ? 'Executive' : 'Learner')}
                    </span>
                  </div>
                  <ChevronDown size={14} className={`dropdown-chevron ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* User Profile Dropdown Menu */}
                {userMenuOpen && (
                  <div className="user-nav-dropdown-menu page-fade-in">
                    <div className="user-dropdown-header">
                      <strong className="user-dropdown-name">{userSession.name}</strong>
                      <span className="user-dropdown-email">{userSession.email}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false)
                        handleNavClick('home')
                      }}
                      className="user-dropdown-item"
                    >
                      <Compass size={15} />
                      <span>Return to Landing Page</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false)
                        handleNavClick('dashboard')
                      }}
                      className="user-dropdown-item"
                    >
                      <LayoutDashboard size={15} />
                      <span>Open My Dashboard</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false)
                        if (onOpenWordBank) onOpenWordBank()
                      }}
                      className="user-dropdown-item"
                    >
                      <BookOpen size={15} />
                      <span>Browse 1,000+ Words</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false)
                        if (onOpenAuth) onOpenAuth('signin', activePersona)
                      }}
                      className="user-dropdown-item"
                    >
                      <User size={15} />
                      <span>Switch Account</span>
                    </button>

                    <div className="user-dropdown-divider"></div>

                    <button
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false)
                        if (onLogout) onLogout()
                      }}
                      className="user-dropdown-item item-logout"
                    >
                      <X size={15} />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="auth-buttons-group">
                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick()
                    if (onOpenAuth) onOpenAuth('signin', activePersona)
                  }}
                  className="btn btn-secondary btn-nav-signin"
                >
                  <span>Sign In</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick()
                    if (onOpenAuth) onOpenAuth('signup', activePersona)
                  }}
                  className="btn btn-primary btn-nav-cta"
                >
                  <span>Get Started</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            )}

          </div>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="mobile-menu-toggle mobile-only"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </nav>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-drawer page-fade-in">
          <div className="mobile-links-list">
            <button
              type="button"
              onClick={() => handleNavClick('home')}
              className={`mobile-nav-btn ${currentPage === 'home' ? 'active' : ''}`}
            >
              🏠 Landing Page & Overview
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('usp')}
              className={`mobile-nav-btn ${currentPage === 'usp' ? 'active' : ''}`}
            >
              Why VocabBridge
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('journey')}
              className={`mobile-nav-btn ${currentPage === 'journey' ? 'active' : ''}`}
            >
              User Journey
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('practice')}
              className={`mobile-nav-btn ${currentPage === 'practice' ? 'active' : ''}`}
            >
              Practice Playground
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('comparison')}
              className={`mobile-nav-btn ${currentPage === 'comparison' ? 'active' : ''}`}
            >
              Comparison Matrix
            </button>
          </div>

          <div className="mobile-modes-section">
            <span className="mobile-modes-title">Switch Learning Mode:</span>
            <div className="mobile-modes-buttons">
              <button
                type="button"
                onClick={() => handlePersonaClick('kid')}
                className={`mobile-mode-choice ${activePersona === 'kid' ? 'choice-active' : ''}`}
              >
                🦁 Kids Mode
              </button>
              <button
                type="button"
                onClick={() => handlePersonaClick('normal')}
                className={`mobile-mode-choice ${activePersona === 'normal' ? 'choice-active' : ''}`}
              >
                👤 Adults Mode
              </button>
              <button
                type="button"
                onClick={() => handlePersonaClick('professional')}
                className={`mobile-mode-choice ${activePersona === 'professional' ? 'choice-active' : ''}`}
              >
                💼 Professionals Mode
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .sticky-nav {
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          background: rgba(255, 255, 255, 0.95);
          border-bottom: 1px solid var(--border-color);
          box-shadow: 0 2px 14px rgba(15, 23, 42, 0.05);
        }

        .nav-wrapper {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 72px;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
        }

        .logo-icon-wrapper {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #FFFFFF;
          box-shadow: 0 4px 12px rgba(79, 70, 229, 0.3);
          flex-shrink: 0;
        }

        .logo-text-group {
          display: flex;
          flex-direction: column;
        }

        .logo-text {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.25rem;
          color: #0F172A;
          line-height: 1.1;
        }

        .logo-highlight {
          color: var(--brand-primary);
        }

        .logo-tagline-sub {
          font-size: 0.7rem;
          font-weight: 600;
          color: #64748B;
          letter-spacing: 0.02em;
        }

        /* Nav links */
        .nav-links {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .nav-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.5rem 0.85rem;
          border-radius: var(--radius-pill);
          border: none;
          background: transparent;
          font-family: var(--font-heading);
          font-size: 0.875rem;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-tab-btn:hover {
          color: var(--brand-primary);
          background: #F1F5F9;
        }

        .nav-tab-btn.active {
          color: var(--brand-primary);
          background: #EEF2FF;
          font-weight: 700;
        }

        /* Nav Actions */
        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .persona-nav-pill-wrapper {
          position: relative;
        }

        .btn-persona-nav-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.45rem 0.95rem;
          background: #F8FAFC;
          border: 1px solid #CBD5E1;
          border-radius: var(--radius-pill);
          font-family: var(--font-heading);
          font-size: 0.825rem;
          font-weight: 700;
          color: #1E293B;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-persona-nav-pill:hover {
          background: #EEF2FF;
          border-color: #A5B4FC;
        }

        .mode-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .dot-kid { background: #FF5A5F; box-shadow: 0 0 6px rgba(255, 90, 95, 0.6); }
        .dot-adult { background: #6366F1; box-shadow: 0 0 6px rgba(99, 102, 241, 0.6); }
        .dot-pro { background: #06B6D4; box-shadow: 0 0 6px rgba(6, 182, 212, 0.6); }

        .dropdown-chevron {
          transition: transform 0.2s ease;
          color: #64748B;
        }

        .rotate-180 {
          transform: rotate(180deg);
        }

        /* Dropdown Menu */
        .persona-dropdown-menu {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 290px;
          background: #FFFFFF;
          border: 1px solid #CBD5E1;
          border-radius: var(--radius-md);
          box-shadow: 0 16px 36px rgba(15, 23, 42, 0.15);
          padding: 0.65rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          animation: appFadeIn 0.2s ease-out;
          z-index: 101;
        }

        .dropdown-label {
          font-size: 0.7rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #94A3B8;
          padding: 0.35rem 0.65rem;
        }

        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.65rem;
          border-radius: var(--radius-sm);
          border: 1px solid transparent;
          background: transparent;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .dropdown-item:hover {
          background: #F8FAFC;
          border-color: #E2E8F0;
        }

        .dropdown-item.item-active {
          background: #EEF2FF;
          border-color: #C7D2FE;
        }

        .dropdown-item-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .bg-kid-soft { background: #FFEAEB; }
        .bg-adult-soft { background: #EEF2FF; }
        .bg-pro-soft { background: rgba(6, 182, 212, 0.12); }

        .item-title {
          display: block;
          font-size: 0.85rem;
          font-weight: 700;
          color: #0F172A;
        }

        .item-sub {
          display: block;
          font-size: 0.725rem;
          color: #64748B;
        }

        .btn-nav-cta {
          padding: 0.55rem 1.15rem;
          font-size: 0.85rem;
          border-radius: var(--radius-pill);
        }

        .btn-nav-wordbank-highlight {
          background: rgba(99, 102, 241, 0.08);
          border: 1px solid rgba(99, 102, 241, 0.25);
          color: #4F46E5 !important;
          font-weight: 700 !important;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
        }

        .btn-nav-wordbank-highlight:hover {
          background: rgba(99, 102, 241, 0.15) !important;
          border-color: #6366F1 !important;
        }

        .nav-word-count-badge {
          background: #6366F1;
          color: #FFFFFF;
          font-size: 0.685rem;
          font-weight: 800;
          padding: 0.15rem 0.5rem;
          border-radius: 9999px;
          letter-spacing: 0.02em;
        }

        .auth-buttons-group {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .btn-nav-signin {
          padding: 0.5rem 1rem;
          font-size: 0.825rem;
          border-radius: var(--radius-pill);
          background: transparent;
          border: 1px solid #CBD5E1;
          color: #334155;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-nav-signin:hover {
          background: #F1F5F9;
          color: #0F172A;
          border-color: #94A3B8;
        }

        /* User Profile Nav Badge */
        .user-profile-nav-wrapper {
          position: relative;
        }

        .btn-user-profile-badge {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.35rem 0.75rem 0.35rem 0.35rem;
          background: #F8FAFC;
          border: 1px solid #CBD5E1;
          border-radius: 9999px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-user-profile-badge:hover {
          background: #EEF2FF;
          border-color: #818CF8;
        }

        .nav-user-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
          color: #FFFFFF;
          font-weight: 800;
          font-size: 0.85rem;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(79, 70, 229, 0.3);
        }

        .nav-user-info-text {
          display: flex;
          flex-direction: column;
          text-align: left;
        }

        .nav-user-name {
          font-size: 0.8rem;
          font-weight: 800;
          color: #0F172A;
          line-height: 1.1;
        }

        .nav-user-role {
          font-size: 0.675rem;
          color: #64748B;
          font-weight: 600;
        }

        .user-nav-dropdown-menu {
          position: absolute;
          top: calc(100% + 8px);
          right: 0;
          width: 240px;
          background: #FFFFFF;
          border: 1px solid #CBD5E1;
          border-radius: 16px;
          box-shadow: 0 16px 36px rgba(15, 23, 42, 0.16);
          padding: 0.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          z-index: 120;
        }

        .user-dropdown-header {
          padding: 0.6rem 0.75rem 0.5rem;
          border-bottom: 1px solid #F1F5F9;
          margin-bottom: 0.25rem;
        }

        .user-dropdown-name {
          display: block;
          font-size: 0.85rem;
          font-weight: 800;
          color: #0F172A;
        }

        .user-dropdown-email {
          display: block;
          font-size: 0.725rem;
          color: #64748B;
        }

        .user-dropdown-item {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.55rem 0.75rem;
          border-radius: 8px;
          border: none;
          background: transparent;
          font-size: 0.8rem;
          font-weight: 600;
          color: #334155;
          cursor: pointer;
          transition: all 0.15s ease;
          text-align: left;
        }

        .user-dropdown-item:hover {
          background: #F8FAFC;
          color: #4F46E5;
        }

        .user-dropdown-item.item-logout {
          color: #EF4444;
        }

        .user-dropdown-item.item-logout:hover {
          background: #FEE2E2;
          color: #DC2626;
        }

        .user-dropdown-divider {
          height: 1px;
          background: #F1F5F9;
          margin: 0.25rem 0;
        }

        /* Mobile elements */
        .mobile-only {
          display: none;
        }

        .mobile-menu-toggle {
          background: transparent;
          border: none;
          color: #0F172A;
          cursor: pointer;
          padding: 0.5rem;
        }

        .mobile-drawer {
          background: #FFFFFF;
          border-bottom: 1px solid var(--border-color);
          padding: 1rem 1.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .mobile-links-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .mobile-nav-btn {
          text-align: left;
          background: transparent;
          border: none;
          padding: 0.65rem 0.85rem;
          border-radius: var(--radius-xs);
          font-size: 0.95rem;
          font-weight: 600;
          color: #334155;
          cursor: pointer;
        }

        .mobile-nav-btn.active {
          background: #EEF2FF;
          color: var(--brand-primary);
        }

        .mobile-modes-section {
          border-top: 1px solid #E2E8F0;
          padding-top: 1rem;
        }

        .mobile-modes-title {
          display: block;
          font-size: 0.8rem;
          font-weight: 700;
          color: #64748B;
          margin-bottom: 0.65rem;
          text-transform: uppercase;
        }

        .mobile-modes-buttons {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .mobile-mode-choice {
          padding: 0.65rem 1rem;
          background: #F8FAFC;
          border: 1px solid #CBD5E1;
          border-radius: var(--radius-sm);
          font-weight: 700;
          font-size: 0.9rem;
          color: #0F172A;
          cursor: pointer;
          text-align: left;
        }

        .mobile-mode-choice.choice-active {
          background: #0F172A;
          color: #FFFFFF;
          border-color: #0F172A;
        }

        @media (max-width: 900px) {
          .desktop-only { display: none; }
          .mobile-only { display: block; }
        }
      `}</style>
    </header>
  )
}
