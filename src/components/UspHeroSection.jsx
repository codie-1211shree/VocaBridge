import React, { useState } from 'react'
import {
  Sparkles,
  ArrowRight,
  Compass,
  Gamepad2,
  User,
  Briefcase,
  CheckCircle2,
  Volume2,
  Layers,
  Star,
  ShieldCheck,
  TrendingUp,
  Flame,
  Award
} from 'lucide-react'
import { sounds } from '../utils/soundEffects'

export default function UspHeroSection({
  onSelectPersona,
  onOpenModeModal,
  onExploreLearningPath,
  onDiscoverVocabBridge
}) {
  const [activePreviewCard, setActivePreviewCard] = useState('kids')

  const handleCardClick = (modeId) => {
    sounds.playClick()
    setActivePreviewCard(modeId)
    if (onOpenModeModal) {
      onOpenModeModal(modeId)
    }
  }

  const handleDirectLaunch = (e, modeId) => {
    e.stopPropagation()
    sounds.playPop()
    if (onSelectPersona) {
      onSelectPersona(modeId)
    }
  }

  const playVoiceSample = (e, text) => {
    e.stopPropagation()
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.rate = 0.95
      window.speechSynthesis.speak(u)
    }
  }

  return (
    <section className="usp-hero-root" id="hero-section">
      {/* Dynamic Background Glow Orbs */}
      <div className="hero-orb hero-orb-indigo"></div>
      <div className="hero-orb hero-orb-cyan"></div>
      <div className="hero-orb hero-orb-coral"></div>

      <div className="container usp-hero-container">
        
        {/* Main USP Top Header */}
        <div className="hero-header text-center">
          <div className="badge badge-brand hero-pill-badge mb-4">
            <Sparkles size={15} className="spin-slow" />
            <span>Personalized English Vocabulary Platform</span>
          </div>

          <h1 className="hero-main-title">
            One Platform. <span className="text-gradient-primary">Three Learning Journeys.</span>
          </h1>

          <p className="hero-main-subheading">
            Whether you're building your first words, improving everyday communication, or mastering professional English, <strong>VocabBridge</strong> adapts to your goals.
          </p>

          {/* Primary & Secondary Call to Actions */}
          <div className="hero-cta-actions">
            <button
              onClick={() => {
                sounds.playPop()
                if (onExploreLearningPath) onExploreLearningPath()
              }}
              className="btn btn-primary btn-hero-lg"
              id="cta-explore-path"
            >
              <span>Explore Your Learning Path</span>
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => {
                sounds.playClick()
                if (onDiscoverVocabBridge) onDiscoverVocabBridge()
              }}
              className="btn btn-secondary btn-hero-lg"
              id="cta-discover-vocabbridge"
            >
              <Compass size={18} />
              <span>Discover VocabBridge</span>
            </button>
          </div>

          {/* Tagline Callout Banner */}
          <div className="tagline-callout">
            <span className="tagline-quote">
              “VocabBridge provides three personalized English-learning experiences in one platform, adapting vocabulary, activities, difficulty, and practice to the needs of Kids, Adults, and Professionals.”
            </span>
          </div>
        </div>

        {/* The 3 Prominent Persona Experience Cards */}
        <div className="hero-persona-cards-grid" role="region" aria-label="Specialized Learning Experiences">
          
          {/* ========================================================
              CARD 1: KIDS MODE
             ======================================================== */}
          <div
            className={`hero-journey-card card-kid-theme ${activePreviewCard === 'kids' ? 'is-focused' : ''}`}
            onClick={() => handleCardClick('kids')}
          >
            {/* Card Ribbon / Badge */}
            <div className="card-header-bar">
              <div className="persona-avatar-box kid-avatar-box">
                <span className="card-emoji-icon">🦁</span>
              </div>
              <span className="persona-chip chip-kid">
                <Gamepad2 size={13} />
                <span>Ages 3 – 12 • Playful</span>
              </span>
            </div>

            {/* Title & Tagline */}
            <div className="card-headline-group">
              <h2 className="persona-card-title">Kids</h2>
              <span className="persona-tagline text-gradient-kid">Learn through play.</span>
            </div>

            <p className="persona-card-desc">
              Foundational English built with friendly cartoon companions, audio phonics, interactive flashcards, and joyful games that spark curiosity.
            </p>

            {/* Interactive Preview Word */}
            <div className="card-interactive-sample kid-sample-box">
              <div className="sample-word-row">
                <span className="sample-label">Sample Word:</span>
                <button
                  type="button"
                  onClick={(e) => playVoiceSample(e, 'Butterfly')}
                  className="sample-audio-btn kid-audio-btn"
                  title="Listen to pronunciation"
                >
                  <Volume2 size={14} />
                  <span>"Butterfly" 🦋</span>
                </button>
              </div>
              <span className="sample-context-text">Phonics: /bʌt.ə.flaɪ/ • Colorful Quiz Game</span>
            </div>

            {/* 3 Key Benefits */}
            <ul className="persona-benefits-list">
              <li>
                <CheckCircle2 size={17} className="benefit-icon text-kid" />
                <span>Basic vocabulary with pictures, phonics & cheerful illustrations</span>
              </li>
              <li>
                <CheckCircle2 size={17} className="benefit-icon text-kid" />
                <span>Fun vocabulary mini-games, flashcards & sentence puzzles</span>
              </li>
              <li>
                <CheckCircle2 size={17} className="benefit-icon text-kid" />
                <span>Colorful quizzes with instant feedback, stars & streaks</span>
              </li>
            </ul>

            {/* Functional Button */}
            <div className="card-footer-action">
              <button
                type="button"
                onClick={(e) => handleDirectLaunch(e, 'kids')}
                className="btn btn-card-action btn-kid-action"
                id="btn-explore-kids-mode"
              >
                <span>Explore Kids Mode</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* ========================================================
              CARD 2: ADULTS MODE
             ======================================================== */}
          <div
            className={`hero-journey-card card-adult-theme ${activePreviewCard === 'adults' ? 'is-focused' : ''}`}
            onClick={() => handleCardClick('adults')}
          >
            {/* Card Ribbon / Badge */}
            <div className="card-header-bar">
              <div className="persona-avatar-box adult-avatar-box">
                <User size={26} className="text-adult" />
              </div>
              <span className="persona-chip chip-adult">
                <Sparkles size={13} />
                <span>Everyday • Fluency</span>
              </span>
            </div>

            {/* Title & Tagline */}
            <div className="card-headline-group">
              <h2 className="persona-card-title">Adults</h2>
              <span className="persona-tagline text-gradient-primary">Speak with confidence.</span>
            </div>

            <p className="persona-card-desc">
              Everyday English communication designed for natural conversations, social confidence, practical quizzes, and steady long-term retention.
            </p>

            {/* Interactive Preview Word */}
            <div className="card-interactive-sample adult-sample-box">
              <div className="sample-word-row">
                <span className="sample-label">Sample Word:</span>
                <button
                  type="button"
                  onClick={(e) => playVoiceSample(e, 'Pragmatic')}
                  className="sample-audio-btn adult-audio-btn"
                  title="Listen to pronunciation"
                >
                  <Volume2 size={14} />
                  <span>"Pragmatic"</span>
                </button>
              </div>
              <span className="sample-context-text">Dealing with things sensibly and realistically.</span>
            </div>

            {/* 3 Key Benefits */}
            <ul className="persona-benefits-list">
              <li>
                <CheckCircle2 size={17} className="benefit-icon text-adult" />
                <span>Everyday English for real-life conversations & social situations</span>
              </li>
              <li>
                <CheckCircle2 size={17} className="benefit-icon text-adult" />
                <span>Contextual grammar, sentence usage & reading comprehension</span>
              </li>
              <li>
                <CheckCircle2 size={17} className="benefit-icon text-adult" />
                <span>Spaced revision, interactive 3D flashcards & accuracy tracking</span>
              </li>
            </ul>

            {/* Functional Button */}
            <div className="card-footer-action">
              <button
                type="button"
                onClick={(e) => handleDirectLaunch(e, 'adults')}
                className="btn btn-card-action btn-adult-action"
                id="btn-explore-adults-mode"
              >
                <span>Explore Adults Mode</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

          {/* ========================================================
              CARD 3: PROFESSIONALS MODE
             ======================================================== */}
          <div
            className={`hero-journey-card card-pro-theme ${activePreviewCard === 'professionals' ? 'is-focused' : ''}`}
            onClick={() => handleCardClick('professionals')}
          >
            {/* Card Ribbon / Badge */}
            <div className="card-header-bar">
              <div className="persona-avatar-box pro-avatar-box">
                <Briefcase size={24} className="text-pro" />
              </div>
              <span className="persona-chip chip-pro">
                <ShieldCheck size={13} />
                <span>Career • Executive</span>
              </span>
            </div>

            {/* Title & Tagline */}
            <div className="card-headline-group">
              <h2 className="persona-card-title">Professionals</h2>
              <span className="persona-tagline text-gradient-pro">Communicate with impact.</span>
            </div>

            <p className="persona-card-desc">
              High-stakes executive communication for job seekers, interviews, board presentations, client negotiations, and corporate influence.
            </p>

            {/* Interactive Preview Word */}
            <div className="card-interactive-sample pro-sample-box">
              <div className="sample-word-row">
                <span className="sample-label">Executive Term:</span>
                <button
                  type="button"
                  onClick={(e) => playVoiceSample(e, 'Perspicacious')}
                  className="sample-audio-btn pro-audio-btn"
                  title="Listen to pronunciation"
                >
                  <Volume2 size={14} />
                  <span>"Perspicacious"</span>
                </button>
              </div>
              <span className="sample-context-text">Deep mental discernment & strategic boardroom acumen.</span>
            </div>

            {/* 3 Key Benefits */}
            <ul className="persona-benefits-list">
              <li>
                <CheckCircle2 size={17} className="benefit-icon text-pro" />
                <span>Boardroom, investor presentation & meeting terminology</span>
              </li>
              <li>
                <CheckCircle2 size={17} className="benefit-icon text-pro" />
                <span>Formal business writing, executive expressions & email vocabulary</span>
              </li>
              <li>
                <CheckCircle2 size={17} className="benefit-icon text-pro" />
                <span>Industry-specific tracks, audio pronunciation & career analytics</span>
              </li>
            </ul>

            {/* Functional Button */}
            <div className="card-footer-action">
              <button
                type="button"
                onClick={(e) => handleDirectLaunch(e, 'professionals')}
                className="btn btn-card-action btn-pro-action"
                id="btn-explore-professional-mode"
              >
                <span>Explore Professional Mode</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        .usp-hero-root {
          position: relative;
          padding: 5rem 0 4.5rem;
          background: linear-gradient(180deg, #F8FAFC 0%, #EFF6FF 50%, #F8FAFC 100%);
          overflow: hidden;
        }

        /* Ambient glowing background orbs */
        .hero-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(90px);
          pointer-events: none;
          z-index: 0;
          opacity: 0.45;
        }

        .hero-orb-indigo {
          width: 500px;
          height: 500px;
          background: rgba(99, 102, 241, 0.25);
          top: -120px;
          left: 50%;
          transform: translateX(-50%);
        }

        .hero-orb-cyan {
          width: 400px;
          height: 400px;
          background: rgba(6, 182, 212, 0.18);
          bottom: 40px;
          right: -100px;
        }

        .hero-orb-coral {
          width: 400px;
          height: 400px;
          background: rgba(255, 90, 95, 0.16);
          bottom: 20px;
          left: -100px;
        }

        .usp-hero-container {
          position: relative;
          z-index: 1;
        }

        .hero-header {
          max-width: 860px;
          margin: 0 auto 3.75rem auto;
        }

        .hero-pill-badge {
          box-shadow: 0 2px 10px rgba(79, 70, 229, 0.1);
        }

        .spin-slow {
          animation: spin 12s linear infinite;
        }

        .hero-main-title {
          font-family: var(--font-heading);
          font-size: clamp(2.35rem, 5vw, 3.75rem);
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.025em;
          color: #0F172A;
          margin-bottom: 1.25rem;
        }

        .hero-main-subheading {
          font-family: var(--font-body);
          font-size: clamp(1.05rem, 2vw, 1.25rem);
          color: #475569;
          line-height: 1.65;
          margin-bottom: 2rem;
          max-width: 760px;
          margin-left: auto;
          margin-right: auto;
        }

        .hero-cta-actions {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 2.25rem;
        }

        .btn-hero-lg {
          padding: 0.95rem 1.95rem;
          font-size: 1.05rem;
          border-radius: var(--radius-pill);
        }

        .tagline-callout {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(226, 232, 240, 0.9);
          border-radius: var(--radius-md);
          padding: 1rem 1.5rem;
          max-width: 800px;
          margin: 0 auto;
          box-shadow: 0 4px 18px rgba(15, 23, 42, 0.04);
        }

        .tagline-quote {
          font-size: 0.95rem;
          font-weight: 500;
          color: #334155;
          line-height: 1.55;
          font-style: italic;
        }

        /* 3 Persona Cards Grid */
        .hero-persona-cards-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
          align-items: stretch;
        }

        @media (max-width: 992px) {
          .hero-persona-cards-grid {
            grid-template-columns: 1fr;
            max-width: 580px;
            margin: 0 auto;
          }
        }

        .hero-journey-card {
          position: relative;
          background: #FFFFFF;
          border-radius: var(--radius-lg);
          padding: 2.25rem 1.85rem;
          display: flex;
          flex-direction: column;
          border: 1px solid var(--border-color);
          box-shadow: 0 10px 30px rgba(15, 23, 42, 0.05);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
        }

        .hero-journey-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(15, 23, 42, 0.1);
        }

        /* Card Themes */
        .card-kid-theme {
          border-top: 5px solid #FF5A5F;
        }
        .card-kid-theme:hover, .card-kid-theme.is-focused {
          border-color: #FF5A5F;
          box-shadow: 0 20px 40px rgba(255, 90, 95, 0.15);
        }

        .card-adult-theme {
          border-top: 5px solid #6366F1;
        }
        .card-adult-theme:hover, .card-adult-theme.is-focused {
          border-color: #6366F1;
          box-shadow: 0 20px 40px rgba(99, 102, 241, 0.15);
        }

        .card-pro-theme {
          border-top: 5px solid #06B6D4;
          background: linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%);
        }
        .card-pro-theme:hover, .card-pro-theme.is-focused {
          border-color: #06B6D4;
          box-shadow: 0 20px 40px rgba(6, 182, 212, 0.18);
        }

        /* Card Header */
        .card-header-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .persona-avatar-box {
          width: 52px;
          height: 52px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.25s ease;
        }

        .hero-journey-card:hover .persona-avatar-box {
          transform: scale(1.08);
        }

        .kid-avatar-box {
          background: #FFEAEB;
          border: 1px solid rgba(255, 90, 95, 0.3);
        }

        .adult-avatar-box {
          background: #EEF2FF;
          border: 1px solid rgba(99, 102, 241, 0.3);
        }

        .pro-avatar-box {
          background: rgba(6, 182, 212, 0.12);
          border: 1px solid rgba(6, 182, 212, 0.3);
        }

        .card-emoji-icon {
          font-size: 1.85rem;
          line-height: 1;
        }

        .persona-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.775rem;
          font-weight: 700;
          padding: 0.3rem 0.75rem;
          border-radius: var(--radius-pill);
          letter-spacing: 0.02em;
        }

        .chip-kid {
          background: #FFF1F2;
          color: #E11D48;
          border: 1px solid #FFE4E6;
        }

        .chip-adult {
          background: #EEF2FF;
          color: #4F46E5;
          border: 1px solid #E0E7FF;
        }

        .chip-pro {
          background: rgba(6, 182, 212, 0.1);
          color: #0891B2;
          border: 1px solid rgba(6, 182, 212, 0.25);
        }

        /* Headline */
        .card-headline-group {
          margin-bottom: 0.85rem;
        }

        .persona-card-title {
          font-family: var(--font-heading);
          font-size: 1.65rem;
          font-weight: 800;
          color: #0F172A;
          margin-bottom: 0.15rem;
        }

        .persona-tagline {
          display: block;
          font-size: 1.05rem;
          font-weight: 700;
        }

        .persona-card-desc {
          font-size: 0.925rem;
          color: #64748B;
          line-height: 1.55;
          margin-bottom: 1.25rem;
          flex-grow: 0;
        }

        /* Interactive sample audio pill */
        .card-interactive-sample {
          padding: 0.85rem 1rem;
          border-radius: var(--radius-sm);
          margin-bottom: 1.5rem;
          border: 1px solid transparent;
        }

        .kid-sample-box {
          background: #FFF8F8;
          border-color: #FFEAEB;
        }

        .adult-sample-box {
          background: #F8FAFC;
          border-color: #EEF2FF;
        }

        .pro-sample-box {
          background: #F0FDFA;
          border-color: #CCFBF1;
        }

        .sample-word-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.3rem;
        }

        .sample-label {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #94A3B8;
        }

        .sample-audio-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-pill);
          padding: 0.25rem 0.65rem;
          font-size: 0.825rem;
          font-weight: 600;
          cursor: pointer;
          color: #1E293B;
          transition: all 0.2s ease;
        }

        .sample-audio-btn:hover {
          background: #0F172A;
          color: #FFFFFF;
          border-color: #0F172A;
        }

        .sample-context-text {
          display: block;
          font-size: 0.8rem;
          color: #64748B;
          font-style: italic;
        }

        /* Benefits list */
        .persona-benefits-list {
          list-style: none;
          padding: 0;
          margin: 0 0 1.75rem 0;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          flex-grow: 1;
        }

        .persona-benefits-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.65rem;
          font-size: 0.885rem;
          color: #334155;
          line-height: 1.45;
        }

        .benefit-icon {
          flex-shrink: 0;
          margin-top: 2px;
        }

        .text-kid { color: #FF5A5F; }
        .text-adult { color: #6366F1; }
        .text-pro { color: #0891B2; }

        /* Card Action Button */
        .card-footer-action {
          margin-top: auto;
        }

        .btn-card-action {
          width: 100%;
          padding: 0.85rem 1.25rem;
          border-radius: var(--radius-pill);
          font-size: 0.95rem;
          font-weight: 700;
          transition: all 0.25s ease;
        }

        .btn-kid-action {
          background: linear-gradient(135deg, #FF5A5F 0%, #FF7A00 100%);
          color: #FFFFFF;
          box-shadow: 0 4px 14px rgba(255, 90, 95, 0.35);
        }
        .btn-kid-action:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(255, 90, 95, 0.45);
        }

        .btn-adult-action {
          background: linear-gradient(135deg, #4F46E5 0%, #6366F1 100%);
          color: #FFFFFF;
          box-shadow: 0 4px 14px rgba(79, 70, 229, 0.35);
        }
        .btn-adult-action:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(79, 70, 229, 0.45);
        }

        .btn-pro-action {
          background: linear-gradient(135deg, #0284C7 0%, #06B6D4 100%);
          color: #FFFFFF;
          box-shadow: 0 4px 14px rgba(6, 182, 212, 0.35);
        }
        .btn-pro-action:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(6, 182, 212, 0.45);
        }
      `}</style>
    </section>
  )
}
