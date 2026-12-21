import React, { useState } from 'react'
import {
  X,
  Sparkles,
  Gamepad2,
  User,
  Briefcase,
  CheckCircle2,
  Volume2,
  ArrowRight,
  ShieldCheck,
  Star,
  Award,
  BookOpen,
  HelpCircle,
  TrendingUp,
  RotateCcw
} from 'lucide-react'
import { sounds } from '../utils/soundEffects'
import confetti from 'canvas-confetti'

const MODE_DETAILS = {
  kids: {
    id: 'kids',
    name: 'Kids Mode',
    target: 'Children learning foundational English (Ages 3 – 12)',
    tagline: 'Learn through play.',
    themeColor: '#FF5A5F',
    badgeText: 'Gamified & Speech Audio',
    icon: Gamepad2,
    emoji: '🦁',
    accentClass: 'theme-kid-modal',
    features: [
      'Basic vocabulary with cheerful pictures and cartoon illustrations',
      'Phonics, sound effects, and voice pronunciation practice',
      'Interactive picture flashcards with touch flipping',
      'Fun vocabulary mini-games: Safari, Bubble Pop, Story Quest, Memory Match',
      'Simple words and playful sentence formation',
      'Colorful quizzes with instant positive feedback',
      'Rewards, shiny stars, collectible trophies, and learning streaks'
    ],
    designDetails: 'Friendly illustrations, bright but balanced colors, rounded cards, playful micro-animations, and simple navigation designed for young learners.',
    levels: [
      { id: 'toddler', label: 'Toddler (Ages 3-5)', words: ['Lion', 'Apple', 'Rainbow'] },
      { id: 'explorer', label: 'Explorer (Ages 6-8)', words: ['Courage', 'Butterfly', 'Friendly'] },
      { id: 'champion', label: 'Champion (Ages 9-12)', words: ['Curiosity', 'Adventure', 'Brilliant'] }
    ],
    sampleWord: {
      word: 'Butterfly',
      phonetic: '/ˈbʌt.ə.flaɪ/',
      meaning: 'A colorful insect with large wings that flutters from flower to flower.',
      sentence: 'The gentle butterfly landed softly on the yellow petal.'
    }
  },
  adults: {
    id: 'adults',
    name: 'Adults Mode',
    target: 'Adults improving everyday English and communication skills',
    tagline: 'Speak with confidence.',
    themeColor: '#6366F1',
    badgeText: 'Everyday Fluency & Conversations',
    icon: User,
    emoji: '👤',
    accentClass: 'theme-adult-modal',
    features: [
      'Everyday English vocabulary for personal and social life',
      'Conversation-based learning and dialogue practice',
      'Grammar, idiomatic nuances, and real sentence usage',
      'Reading comprehension and contextual passage analysis',
      'Practical quizzes and interactive 3D flashcards',
      'Vocabulary tailored for real-life travel, dining, and social situations',
      'Progress tracking, retention analytics, and spaced revision'
    ],
    designDetails: 'Clean, elegant, minimal UI with readable typography, balanced colors, intuitive navigation, and distraction-free learning flows.',
    levels: [
      { id: 'a1', label: 'Beginner (A1-A2)', words: ['Grateful', 'Curious', 'Polite'] },
      { id: 'b1', label: 'Intermediate (B1-B2)', words: ['Pragmatic', 'Resilient', 'Spontaneous'] },
      { id: 'c1', label: 'Advanced (C1-C2)', words: ['Quintessential', 'Sagacious', 'Eloquent'] }
    ],
    sampleWord: {
      word: 'Pragmatic',
      phonetic: '/præɡˈmæt.ɪk/',
      meaning: 'Dealing with things sensibly and realistically in a way that is based on practical rather than theoretical considerations.',
      sentence: 'We took a pragmatic approach to solving the weekend travel problem.'
    }
  },
  professionals: {
    id: 'professionals',
    name: 'Professionals Mode',
    target: 'Students, job seekers, and working professionals',
    tagline: 'Communicate with impact.',
    themeColor: '#06B6D4',
    badgeText: 'Executive & Workplace Impact',
    icon: Briefcase,
    emoji: '💼',
    accentClass: 'theme-pro-modal',
    features: [
      'Business and workplace vocabulary for corporate impact',
      'Formal English and refined executive expressions',
      'Email-writing and correspondence power vocabulary',
      'Presentation and high-stakes meeting terminology',
      'Interview and career communication practice',
      'Industry-specific terminology (tech, finance, consulting, leadership)',
      'Advanced vocabulary exercises, speech analytics, and corporate dashboard'
    ],
    designDetails: 'Premium, professional dashboard with refined typography, structured cards, clean charts, and subtle animations suited for executive environments.',
    levels: [
      { id: 'career_start', label: 'Early Career & Job Seekers', words: ['Articulate', 'Proactive', 'Diligent'] },
      { id: 'mid_mgmt', label: 'Mid-Management & Leaders', words: ['Synergize', 'Delegate', 'Facilitate'] },
      { id: 'executive', label: 'Senior Executive & Boardroom', words: ['Perspicacious', 'Equanimity', 'Conciliatory'] }
    ],
    sampleWord: {
      word: 'Perspicacious',
      phonetic: '/ˌpɜː.spɪˈkeɪ.ʃəs/',
      meaning: 'Having a ready insight into and deep understanding of complex corporate dynamics; keenly discerning.',
      sentence: 'The perspicacious analyst identified the macro market trend two quarters in advance.'
    }
  }
}

export default function ModeDetailModal({ modeId, onClose, onLaunchMode }) {
  const currentMode = MODE_DETAILS[modeId] || MODE_DETAILS.adults
  const [selectedLevelIdx, setSelectedLevelIdx] = useState(0)

  const playWordVoice = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.rate = 0.92
      window.speechSynthesis.speak(u)
    }
  }

  const handleLaunch = () => {
    sounds.playCheer()
    try {
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } })
    } catch (e) {}
    if (onLaunchMode) {
      onLaunchMode(currentMode.id)
    }
  }

  const Icon = currentMode.icon

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className={`modal-content-box mode-detail-modal-card ${currentMode.accentClass}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-mode-title"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="modal-close-btn"
          aria-label="Close dialog"
        >
          <X size={20} />
        </button>

        {/* Modal Top Header */}
        <div className="modal-header-hero">
          <div className="modal-header-top-row">
            <span className="modal-emoji-icon">{currentMode.emoji}</span>
            <span className="modal-badge-tag">{currentMode.badgeText}</span>
          </div>

          <h2 id="modal-mode-title" className="modal-title">
            {currentMode.name}
          </h2>
          <span className="modal-tagline">{currentMode.tagline}</span>
          <p className="modal-target-text">
            <strong>Target Audience:</strong> {currentMode.target}
          </p>
        </div>

        {/* Main Content Area */}
        <div className="modal-body-scroll">
          
          {/* Level Selector */}
          <div className="modal-section-block">
            <h4 className="modal-section-title">Select Learning Level Tier</h4>
            <div className="modal-level-buttons">
              {currentMode.levels.map((lvl, idx) => (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => { setSelectedLevelIdx(idx); sounds.playClick(); }}
                  className={`modal-level-btn ${selectedLevelIdx === idx ? 'level-active' : ''}`}
                >
                  <span className="lvl-title">{lvl.label}</span>
                  <span className="lvl-words-preview">{lvl.words.join(' • ')}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Audio Word Preview */}
          <div className="modal-section-block sample-word-modal-box">
            <div className="sample-word-header">
              <span className="sample-tag-lbl">Sample Vocabulary Experience</span>
              <button
                type="button"
                onClick={() => playWordVoice(currentMode.sampleWord.word)}
                className="btn-modal-listen"
              >
                <Volume2 size={15} />
                <span>Hear Native Voice</span>
              </button>
            </div>

            <div className="sample-word-body">
              <strong className="sample-word-head">{currentMode.sampleWord.word}</strong>
              <span className="sample-word-phonetic">{currentMode.sampleWord.phonetic}</span>
              <p className="sample-word-meaning">{currentMode.sampleWord.meaning}</p>
              <blockquote className="sample-word-sentence">
                "{currentMode.sampleWord.sentence}"
              </blockquote>
            </div>
          </div>

          {/* Complete Feature List */}
          <div className="modal-section-block">
            <h4 className="modal-section-title">Features Included in {currentMode.name}</h4>
            <ul className="modal-features-checklist">
              {currentMode.features.map((feat, i) => (
                <li key={i}>
                  <CheckCircle2 size={16} className="modal-check-icon" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* UI/UX Design Approach */}
          <div className="modal-section-block design-note-box">
            <h4 className="modal-section-title">UI / UX Design Philosophy</h4>
            <p className="design-note-text">{currentMode.designDetails}</p>
          </div>

        </div>

        {/* Modal Sticky Bottom Action Footer */}
        <div className="modal-footer-action-bar">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-secondary modal-cancel-btn"
          >
            Close
          </button>

          <button
            type="button"
            onClick={handleLaunch}
            className="btn btn-primary modal-launch-btn"
          >
            <span>Launch {currentMode.name} Now</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <style>{`
          .mode-detail-modal-card {
            max-width: 680px;
            width: 95%;
            background: #FFFFFF;
            border-radius: var(--radius-lg);
            overflow: hidden;
            display: flex;
            flex-direction: column;
            border: 1px solid #CBD5E1;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
          }

          .modal-close-btn {
            position: absolute;
            top: 1rem;
            right: 1rem;
            background: rgba(0, 0, 0, 0.05);
            border: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            color: #475569;
            z-index: 10;
            transition: all 0.2s ease;
          }

          .modal-close-btn:hover {
            background: #0F172A;
            color: #FFFFFF;
          }

          /* Header Hero */
          .modal-header-hero {
            padding: 2rem 2rem 1.5rem;
            border-bottom: 1px solid #E2E8F0;
          }

          .theme-kid-modal .modal-header-hero {
            background: linear-gradient(180deg, #FFF1F2 0%, #FFFFFF 100%);
          }

          .theme-adult-modal .modal-header-hero {
            background: linear-gradient(180deg, #EEF2FF 0%, #FFFFFF 100%);
          }

          .theme-pro-modal .modal-header-hero {
            background: linear-gradient(180deg, #ECFEFF 0%, #FFFFFF 100%);
          }

          .modal-header-top-row {
            display: flex;
            align-items: center;
            gap: 0.65rem;
            margin-bottom: 0.65rem;
          }

          .modal-emoji-icon {
            font-size: 2rem;
            line-height: 1;
          }

          .modal-badge-tag {
            font-size: 0.775rem;
            font-weight: 700;
            padding: 0.25rem 0.65rem;
            border-radius: var(--radius-pill);
            background: #FFFFFF;
            border: 1px solid #E2E8F0;
            color: #0F172A;
          }

          .modal-title {
            font-family: var(--font-heading);
            font-size: 1.85rem;
            font-weight: 800;
            color: #0F172A;
            margin-bottom: 0.2rem;
          }

          .modal-tagline {
            display: block;
            font-size: 1.05rem;
            font-weight: 700;
            color: var(--brand-primary);
            margin-bottom: 0.5rem;
          }

          .theme-kid-modal .modal-tagline { color: #FF5A5F; }
          .theme-adult-modal .modal-tagline { color: #6366F1; }
          .theme-pro-modal .modal-tagline { color: #0891B2; }

          .modal-target-text {
            font-size: 0.9rem;
            color: #64748B;
            margin: 0;
          }

          /* Body scroll */
          .modal-body-scroll {
            padding: 1.75rem 2rem;
            max-height: 55vh;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
          }

          .modal-section-title {
            font-family: var(--font-heading);
            font-size: 0.95rem;
            font-weight: 700;
            color: #0F172A;
            margin-bottom: 0.75rem;
            text-transform: uppercase;
            letter-spacing: 0.04em;
          }

          /* Level buttons */
          .modal-level-buttons {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 0.5rem;
          }

          @media (max-width: 600px) {
            .modal-level-buttons {
              grid-template-columns: 1fr;
            }
          }

          .modal-level-btn {
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: var(--radius-sm);
            padding: 0.65rem 0.85rem;
            text-align: left;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
          }

          .modal-level-btn:hover {
            background: #EEF2FF;
          }

          .modal-level-btn.level-active {
            border-color: var(--brand-primary);
            background: #EEF2FF;
            box-shadow: 0 0 0 1px var(--brand-primary);
          }

          .lvl-title {
            font-weight: 700;
            font-size: 0.85rem;
            color: #0F172A;
          }

          .lvl-words-preview {
            font-size: 0.75rem;
            color: #64748B;
          }

          /* Sample Word Box */
          .sample-word-modal-box {
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: var(--radius-md);
            padding: 1.25rem;
          }

          .sample-word-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 0.75rem;
          }

          .sample-tag-lbl {
            font-size: 0.75rem;
            font-weight: 700;
            text-transform: uppercase;
            color: #64748B;
          }

          .btn-modal-listen {
            display: inline-flex;
            align-items: center;
            gap: 0.35rem;
            background: #FFFFFF;
            border: 1px solid #CBD5E1;
            border-radius: var(--radius-pill);
            padding: 0.3rem 0.75rem;
            font-size: 0.8rem;
            font-weight: 700;
            cursor: pointer;
            color: #0F172A;
          }

          .btn-modal-listen:hover {
            background: #0F172A;
            color: #FFFFFF;
          }

          .sample-word-head {
            font-size: 1.4rem;
            font-weight: 800;
            color: #0F172A;
            margin-right: 0.5rem;
          }

          .sample-word-phonetic {
            font-size: 0.85rem;
            color: #64748B;
          }

          .sample-word-meaning {
            font-size: 0.9rem;
            color: #334155;
            margin: 0.5rem 0;
            line-height: 1.5;
          }

          .sample-word-sentence {
            font-size: 0.85rem;
            color: #475569;
            font-style: italic;
            border-left: 3px solid #CBD5E1;
            padding-left: 0.75rem;
            margin: 0;
          }

          /* Checklist */
          .modal-features-checklist {
            list-style: none;
            padding: 0;
            margin: 0;
            display: flex;
            flex-direction: column;
            gap: 0.65rem;
          }

          .modal-features-checklist li {
            display: flex;
            align-items: flex-start;
            gap: 0.65rem;
            font-size: 0.9rem;
            color: #334155;
            line-height: 1.45;
          }

          .modal-check-icon {
            flex-shrink: 0;
            margin-top: 3px;
            color: #10B981;
          }

          /* Design note */
          .design-note-box {
            background: #F1F5F9;
            padding: 1rem 1.25rem;
            border-radius: var(--radius-sm);
          }

          .design-note-text {
            font-size: 0.875rem;
            color: #475569;
            margin: 0;
            line-height: 1.5;
          }

          /* Footer bar */
          .modal-footer-action-bar {
            padding: 1rem 2rem;
            background: #FFFFFF;
            border-top: 1px solid #E2E8F0;
            display: flex;
            align-items: center;
            justify-content: flex-end;
            gap: 0.75rem;
          }

          .modal-launch-btn {
            border-radius: var(--radius-pill);
            padding: 0.75rem 1.75rem;
          }
        `}</style>
      </div>
    </div>
  )
}
