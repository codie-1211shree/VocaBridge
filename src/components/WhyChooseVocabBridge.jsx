import React, { useState } from 'react'
import {
  Sparkles,
  Sliders,
  BookOpenCheck,
  Globe2,
  RotateCcw,
  TrendingUp,
  Gamepad2,
  CheckCircle2,
  Volume2,
  Zap,
  ArrowRight,
  Flame,
  Award,
  Layers,
  Clock,
  ShieldCheck,
  Check,
  AlertCircle
} from 'lucide-react'
import AnimatedCounter from './AnimatedCounter'
import { sounds } from '../utils/soundEffects'
import confetti from 'canvas-confetti'

// 1. Personalized Learning data matrix
const PERSONALIZED_MATRIX = {
  kids: {
    group: 'Kids (Ages 3-12)',
    levels: [
      { id: 'toddler', name: 'Ages 3-5 (Toddler)', word: 'Safari', type: 'noun', context: 'Picture books, animal sounds & color naming' },
      { id: 'explorer', name: 'Ages 6-8 (Explorer)', word: 'Courage', type: 'noun', context: 'Phonics blends, sentence building & story quest' },
      { id: 'champion', name: 'Ages 9-12 (Champion)', word: 'Curiosity', type: 'noun', context: 'Grammar basics, science trivia & spelling match' }
    ]
  },
  adults: {
    group: 'Adults (Everyday Fluency)',
    levels: [
      { id: 'a1', name: 'A1-A2 (Beginner)', word: 'Grateful', type: 'adjective', context: 'Daily greetings, polite social phrases & shopping' },
      { id: 'b1', name: 'B1-B2 (Intermediate)', word: 'Pragmatic', type: 'adjective', context: 'Expressing viewpoints, travel & reading articles' },
      { id: 'c1', name: 'C1-C2 (Advanced)', word: 'Eloquent', type: 'adjective', context: 'Nuanced debate, literary comprehension & idioms' }
    ]
  },
  professionals: {
    group: 'Professionals (Career & Workplace)',
    levels: [
      { id: 'career_start', name: 'Job Seeker & Early Career', word: 'Articulate', type: 'verb', context: 'Resume power verbs & interview self-introduction' },
      { id: 'mid_mgmt', name: 'Mid-Management', word: 'Synergize', type: 'verb', context: 'Sprint reviews, cross-functional alignment & emails' },
      { id: 'executive', name: 'Executive & C-Suite', word: 'Perspicacious', type: 'adjective', context: 'Boardroom diplomacy, investor pitch & M&A' }
    ]
  }
}

// 2. Learn Practice Test Steps
const LPT_STEPS = [
  {
    step: 1,
    title: '1. Learn',
    word: 'Meticulous',
    pos: 'adjective',
    phonetic: '/məˈtɪk.jə.ləs/',
    def: 'Showing great attention to detail; very careful and precise.',
    example: 'He gave meticulous attention to every clause in the contract.'
  },
  {
    step: 2,
    title: '2. Practice',
    instruction: 'Complete the sentence with the correct word:',
    sentence: 'The architectural firm created _____ blueprints for the museum.',
    options: ['meticulous', 'careless', 'hasty'],
    correctIndex: 0
  },
  {
    step: 3,
    title: '3. Test',
    instruction: 'Which word is the closest synonym?',
    question: 'Select the synonym for "Meticulous":',
    options: ['Painstaking & Thorough', 'Casual & Superficial', 'Impetuous & Rash'],
    correctIndex: 0
  }
]

// 3. Real World Application Scenarios
const REAL_WORLD_SCENARIOS = [
  {
    id: 'email',
    title: 'Professional Email',
    category: 'Professionals',
    targetWord: 'Conciliatory',
    context: 'Subject: Aligning on Q3 Roadmap Priorities',
    snippet: 'Dear Team, In our recent cross-functional review, we adopted a conciliatory approach to accommodate design concerns while maintaining our deadline integrity.',
    takeaway: 'Replaces weak phrasing ("tried to be nice") with executive leadership vocabulary.'
  },
  {
    id: 'conversation',
    title: 'Casual Conversation',
    category: 'Adults',
    targetWord: 'Spontaneous',
    context: 'Weekend discussion with friends',
    snippet: '"Instead of following our strict travel itinerary, we decided to be spontaneous and explore the coastal hiking trail."',
    takeaway: 'Enables natural, fluid everyday expression without second-guessing grammar.'
  },
  {
    id: 'story',
    title: 'Kids Story & Mascot Quest',
    category: 'Kids',
    targetWord: 'Adventure',
    context: 'Sparky the Dragon\'s Magical Journey',
    snippet: '"Sparky packed his little compass and set off on a grand adventure through the Whispering Woods!"',
    takeaway: 'Associates words with memorable narrative emotions and colorful characters.'
  }
]

export default function WhyChooseVocabBridge() {
  // Feature 1: Personalized Learning state
  const [activePersonaTab, setActivePersonaTab] = useState('adults')
  const [activeLevelIndex, setActiveLevelIndex] = useState(1)

  // Feature 2: Learn Practice Test state
  const [lptActiveStep, setLptActiveStep] = useState(0)
  const [practiceAnswer, setPracticeAnswer] = useState(null)
  const [testAnswer, setTestAnswer] = useState(null)

  // Feature 3: Real World Application state
  const [activeScenarioId, setActiveScenarioId] = useState('email')

  // Feature 4: Smart Revision state
  const [revisionWords, setRevisionWords] = useState([
    { id: 1, word: 'Ephemeral', status: 'Due Today', difficulty: 'Hard', reviewsLeft: 2 },
    { id: 2, word: 'Equanimity', status: 'Due Tomorrow', difficulty: 'Medium', reviewsLeft: 1 },
    { id: 3, word: 'Sagacious', status: 'Mastered', difficulty: 'Easy', reviewsLeft: 0 }
  ])

  // Feature 5: Progress Intelligence state
  const [activeMetricMode, setActiveMetricMode] = useState('adults')

  // Feature 6: Engaging Experiences state
  const [engagingMode, setEngagingMode] = useState('kids')
  const [flipCardFlipped, setFlipCardFlipped] = useState(false)

  const handlePracticeSelect = (index) => {
    setPracticeAnswer(index)
    if (index === LPT_STEPS[1].correctIndex) {
      sounds.playStarChime()
    } else {
      sounds.playBoing()
    }
  }

  const handleTestSelect = (index) => {
    setTestAnswer(index)
    if (index === LPT_STEPS[2].correctIndex) {
      sounds.playCheer()
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } })
      } catch (e) {}
    } else {
      sounds.playBoing()
    }
  }

  const handleMasterWord = (id) => {
    sounds.playStarChime()
    setRevisionWords(prev =>
      prev.map(item => item.id === id ? { ...item, status: 'Mastered', reviewsLeft: 0 } : item)
    )
  }

  const playVoice = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const u = new SpeechSynthesisUtterance(text)
      u.rate = 0.95
      window.speechSynthesis.speak(u)
    }
  }

  const currentLevels = PERSONALIZED_MATRIX[activePersonaTab].levels
  const selectedLevel = currentLevels[activeLevelIndex] || currentLevels[0]
  const activeScenario = REAL_WORLD_SCENARIOS.find(s => s.id === activeScenarioId)

  return (
    <section className="why-vocabbridge-section" id="usp-section">
      <div className="container">

        {/* Section Header */}
        <div className="section-head text-center">
          <div className="badge badge-brand mb-3">
            <Zap size={14} />
            <span>Why Choose VocabBridge</span>
          </div>

          <h2 className="section-title">
            The Unique Selling Proposition Behind <span className="text-gradient-primary">VocabBridge</span>
          </h2>

          <p className="section-subtitle">
            Most platforms offer static flashcard lists. VocabBridge adapts the vocabulary, practice mechanics, interaction design, and revision rhythm to <strong>Kids</strong>, <strong>Adults</strong>, and <strong>Professionals</strong>.
          </p>

          <div className="core-usp-callout-bar card">
            <div className="usp-callout-icon">
              <Sparkles size={22} className="text-brand" />
            </div>
            <div className="usp-callout-body">
              <span className="usp-callout-label">CORE ARCHITECTURE & ADVANTAGE</span>
              <p className="usp-callout-quote">
                “VocabBridge provides three personalized English-learning experiences in one platform, adapting vocabulary, activities, difficulty, and practice to the needs of Kids, Adults, and Professionals.”
              </p>
            </div>
          </div>
        </div>

        {/* 6-Item USP Feature Grid */}
        <div className="usp-features-grid" role="region" aria-label="Why Choose VocabBridge Features">

          {/* ========================================================
              FEATURE 1: Personalized Learning
             ======================================================== */}
          <div className="usp-card-box card card-accent-purple" id="feature-personalized-learning">
            <div className="usp-card-header">
              <div className="icon-pill bg-purple-soft">
                <Sliders size={22} className="text-purple" />
              </div>
              <div className="card-status-badges">
                <span className="status-badge badge-active" title="Implemented and functional">Live Feature</span>
                <span className="card-order-num">01</span>
              </div>
            </div>

            <h3 className="usp-feature-title">1. Personalized Learning</h3>
            <p className="usp-feature-desc">
              Learning content tailored to the selected user group and proficiency level. Kids, everyday adults, and corporate executives receive targeted vocabulary matched to their real-world goals.
            </p>

            {/* Interactive Widget 1 */}
            <div className="feature-interactive-widget">
              <div className="widget-tab-row">
                <button
                  type="button"
                  onClick={() => { setActivePersonaTab('kids'); setActiveLevelIndex(0); sounds.playClick(); }}
                  className={`widget-tab-btn ${activePersonaTab === 'kids' ? 'active-kid' : ''}`}
                >
                  Kids (Ages 3-12)
                </button>
                <button
                  type="button"
                  onClick={() => { setActivePersonaTab('adults'); setActiveLevelIndex(1); sounds.playClick(); }}
                  className={`widget-tab-btn ${activePersonaTab === 'adults' ? 'active-adult' : ''}`}
                >
                  Adults (Everyday)
                </button>
                <button
                  type="button"
                  onClick={() => { setActivePersonaTab('professionals'); setActiveLevelIndex(1); sounds.playClick(); }}
                  className={`widget-tab-btn ${activePersonaTab === 'professionals' ? 'active-pro' : ''}`}
                >
                  Professionals
                </button>
              </div>

              {/* Sub-level selector */}
              <div className="level-pills-row">
                {currentLevels.map((lvl, idx) => (
                  <button
                    key={lvl.id}
                    type="button"
                    onClick={() => { setActiveLevelIndex(idx); sounds.playPop(); }}
                    className={`level-pill-btn ${activeLevelIndex === idx ? 'pill-selected' : ''}`}
                  >
                    {lvl.name}
                  </button>
                ))}
              </div>

              {/* Live Tailored Preview Output */}
              <div className="widget-output-box">
                <div className="output-row-top">
                  <span className="output-tag">{selectedLevel.name}</span>
                  <button
                    type="button"
                    onClick={() => playVoice(selectedLevel.word)}
                    className="audio-chip"
                    title="Pronounce"
                  >
                    <Volume2 size={13} />
                    <span>Speak</span>
                  </button>
                </div>
                <div className="output-word-row">
                  <strong className="output-word-term">{selectedLevel.word}</strong>
                  <span className="output-word-type">({selectedLevel.type})</span>
                </div>
                <p className="output-context-desc"><strong>Target Focus:</strong> {selectedLevel.context}</p>
              </div>

              {/* Transparent Capability Note */}
              <div className="capability-clarity-note">
                <CheckCircle2 size={13} className="text-green" />
                <span>Active: 3-tier persona catalog & level routing. (Planned: Neural auto-placement test).</span>
              </div>
            </div>
          </div>

          {/* ========================================================
              FEATURE 2: Learn, Practice, and Test
             ======================================================== */}
          <div className="usp-card-box card card-accent-blue" id="feature-learn-practice-test">
            <div className="usp-card-header">
              <div className="icon-pill bg-blue-soft">
                <BookOpenCheck size={22} className="text-blue" />
              </div>
              <div className="card-status-badges">
                <span className="status-badge badge-active">Live Feature</span>
                <span className="card-order-num">02</span>
              </div>
            </div>

            <h3 className="usp-feature-title">2. Learn, Practice, and Test</h3>
            <p className="usp-feature-desc">
              Vocabulary learning, exercises, and quizzes in one platform. Users never just look at words; they immediately apply them in context and confirm their mastery.
            </p>

            {/* Interactive Widget 2 */}
            <div className="feature-interactive-widget">
              <div className="lpt-step-tabs">
                {LPT_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    type="button"
                    onClick={() => { setLptActiveStep(idx); sounds.playClick(); }}
                    className={`lpt-tab-btn ${lptActiveStep === idx ? 'active-lpt' : ''}`}
                  >
                    {s.title}
                  </button>
                ))}
              </div>

              <div className="lpt-step-content-area">
                {/* Step 1: Learn */}
                {lptActiveStep === 0 && (
                  <div className="step-learn-pane page-fade-in">
                    <div className="output-row-top">
                      <span className="output-tag">Definition & Audio</span>
                      <button
                        type="button"
                        onClick={() => playVoice(LPT_STEPS[0].word)}
                        className="audio-chip"
                      >
                        <Volume2 size={13} />
                        <span>{LPT_STEPS[0].phonetic}</span>
                      </button>
                    </div>
                    <strong className="output-word-term">{LPT_STEPS[0].word}</strong>
                    <span className="output-word-type">({LPT_STEPS[0].pos})</span>
                    <p className="lpt-def-text">{LPT_STEPS[0].def}</p>
                    <blockquote className="lpt-example-quote">"{LPT_STEPS[0].example}"</blockquote>
                  </div>
                )}

                {/* Step 2: Practice */}
                {lptActiveStep === 1 && (
                  <div className="step-practice-pane page-fade-in">
                    <p className="lpt-instruction">{LPT_STEPS[1].instruction}</p>
                    <p className="lpt-sentence-box">{LPT_STEPS[1].sentence}</p>
                    <div className="options-choice-grid">
                      {LPT_STEPS[1].options.map((opt, i) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handlePracticeSelect(i)}
                          className={`choice-opt-btn ${practiceAnswer === i ? (i === LPT_STEPS[1].correctIndex ? 'choice-correct' : 'choice-wrong') : ''}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {practiceAnswer === LPT_STEPS[1].correctIndex && (
                      <span className="feedback-badge feedback-success">✓ Correct! Context reinforced.</span>
                    )}
                  </div>
                )}

                {/* Step 3: Test */}
                {lptActiveStep === 2 && (
                  <div className="step-test-pane page-fade-in">
                    <p className="lpt-instruction">{LPT_STEPS[2].question}</p>
                    <div className="options-choice-grid">
                      {LPT_STEPS[2].options.map((opt, i) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleTestSelect(i)}
                          className={`choice-opt-btn ${testAnswer === i ? (i === LPT_STEPS[2].correctIndex ? 'choice-correct' : 'choice-wrong') : ''}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {testAnswer === LPT_STEPS[2].correctIndex && (
                      <span className="feedback-badge feedback-success">🎉 Test passed! Word added to memory bank.</span>
                    )}
                  </div>
                )}
              </div>

              <div className="capability-clarity-note">
                <CheckCircle2 size={13} className="text-green" />
                <span>Integrated: Learn definition → Immediate fill-in → Instant quiz test.</span>
              </div>
            </div>
          </div>

          {/* ========================================================
              FEATURE 3: Real-World Application
             ======================================================== */}
          <div className="usp-card-box card card-accent-green" id="feature-real-world-application">
            <div className="usp-card-header">
              <div className="icon-pill bg-green-soft">
                <Globe2 size={22} className="text-green" />
              </div>
              <div className="card-status-badges">
                <span className="status-badge badge-active">Live Feature</span>
                <span className="card-order-num">03</span>
              </div>
            </div>

            <h3 className="usp-feature-title">3. Real-World Application</h3>
            <p className="usp-feature-desc">
              Learn how to use words in conversations, sentences, emails, and workplace situations. No disconnected dictionary lists—every word connects to practical usage.
            </p>

            {/* Interactive Widget 3 */}
            <div className="feature-interactive-widget">
              <div className="widget-tab-row">
                {REAL_WORLD_SCENARIOS.map(sc => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => { setActiveScenarioId(sc.id); sounds.playClick(); }}
                    className={`widget-tab-btn ${activeScenarioId === sc.id ? 'active-green' : ''}`}
                  >
                    {sc.title}
                  </button>
                ))}
              </div>

              <div className="scenario-card-view">
                <div className="scenario-header">
                  <span className="scenario-badge">{activeScenario.category} Scenario</span>
                  <span className="target-chip">Keyword: <strong>{activeScenario.targetWord}</strong></span>
                </div>
                <div className="scenario-context-tag">{activeScenario.context}</div>
                <div className="scenario-snippet-box">
                  <p className="scenario-text">{activeScenario.snippet}</p>
                </div>
                <div className="scenario-takeaway-row">
                  <CheckCircle2 size={14} className="text-green" />
                  <span>{activeScenario.takeaway}</span>
                </div>
              </div>

              <div className="capability-clarity-note">
                <CheckCircle2 size={13} className="text-green" />
                <span>Active: Practical sentence contexts for workplace, daily talk & storytelling.</span>
              </div>
            </div>
          </div>

          {/* ========================================================
              FEATURE 4: Smart Revision
             ======================================================== */}
          <div className="usp-card-box card card-accent-orange" id="feature-smart-revision">
            <div className="usp-card-header">
              <div className="icon-pill bg-orange-soft">
                <RotateCcw size={22} className="text-orange" />
              </div>
              <div className="card-status-badges">
                <span className="status-badge badge-active">Live Feature</span>
                <span className="card-order-num">04</span>
              </div>
            </div>

            <h3 className="usp-feature-title">4. Smart Revision</h3>
            <p className="usp-feature-desc">
              Revisit difficult words and encourage consistent practice. Words marked difficult or missed in quizzes are scheduled for prioritized revision.
            </p>

            {/* Interactive Widget 4 */}
            <div className="feature-interactive-widget">
              <div className="revision-items-list">
                {revisionWords.map(item => (
                  <div key={item.id} className="revision-word-item">
                    <div className="rev-word-meta">
                      <span className="rev-word-title">{item.word}</span>
                      <span className={`rev-diff-tag diff-${item.difficulty.toLowerCase()}`}>
                        {item.difficulty}
                      </span>
                    </div>

                    <div className="rev-word-action">
                      <span className={`rev-status-pill status-${item.status === 'Mastered' ? 'mastered' : 'due'}`}>
                        {item.status}
                      </span>
                      {item.status !== 'Mastered' && (
                        <button
                          type="button"
                          onClick={() => handleMasterWord(item.id)}
                          className="btn-mark-mastered"
                          title="Review & Mark Mastered"
                        >
                          <Check size={12} />
                          <span>Review</span>
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="capability-clarity-note">
                <CheckCircle2 size={13} className="text-green" />
                <span>Active: Difficult word queue & review triggers. (Planned: Algorithmic SM-2 Spaced Repetition).</span>
              </div>
            </div>
          </div>

          {/* ========================================================
              FEATURE 5: Progress Intelligence
             ======================================================== */}
          <div className="usp-card-box card card-accent-indigo" id="feature-progress-intelligence">
            <div className="usp-card-header">
              <div className="icon-pill bg-indigo-soft">
                <TrendingUp size={22} className="text-indigo" />
              </div>
              <div className="card-status-badges">
                <span className="status-badge badge-active">Live Feature</span>
                <span className="card-order-num">05</span>
              </div>
            </div>

            <h3 className="usp-feature-title">5. Progress Intelligence</h3>
            <p className="usp-feature-desc">
              Track vocabulary learned, quiz scores, accuracy, and improvement over time. Clear visual indicators motivate users with real accountability.
            </p>

            {/* Interactive Widget 5 */}
            <div className="feature-interactive-widget">
              <div className="widget-tab-row">
                <button
                  type="button"
                  onClick={() => { setActiveMetricMode('kids'); sounds.playClick(); }}
                  className={`widget-tab-btn ${activeMetricMode === 'kids' ? 'active-kid' : ''}`}
                >
                  Kids Metrics
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveMetricMode('adults'); sounds.playClick(); }}
                  className={`widget-tab-btn ${activeMetricMode === 'adults' ? 'active-adult' : ''}`}
                >
                  Adults Metrics
                </button>
                <button
                  type="button"
                  onClick={() => { setActiveMetricMode('pro'); sounds.playClick(); }}
                  className={`widget-tab-btn ${activeMetricMode === 'pro' ? 'active-pro' : ''}`}
                >
                  Pro Metrics
                </button>
              </div>

              {activeMetricMode === 'kids' && (
                <div className="metrics-display-grid page-fade-in">
                  <div className="metric-tile">
                    <span className="metric-val text-kid"><AnimatedCounter value={18} /> ⭐</span>
                    <span className="metric-lbl">Stars Collected</span>
                  </div>
                  <div className="metric-tile">
                    <span className="metric-val text-orange"><AnimatedCounter value={5} suffix=" Days" /> 🔥</span>
                    <span className="metric-lbl">Fun Streak</span>
                  </div>
                  <div className="metric-tile">
                    <span className="metric-val text-green"><AnimatedCounter value={24} /> 🏆</span>
                    <span className="metric-lbl">Games Won</span>
                  </div>
                </div>
              )}

              {activeMetricMode === 'adults' && (
                <div className="metrics-display-grid page-fade-in">
                  <div className="metric-tile">
                    <span className="metric-val text-blue"><AnimatedCounter value={142} /></span>
                    <span className="metric-lbl">Words Mastered</span>
                  </div>
                  <div className="metric-tile">
                    <span className="metric-val text-green"><AnimatedCounter value={91} suffix="%" /></span>
                    <span className="metric-lbl">Quiz Accuracy</span>
                  </div>
                  <div className="metric-tile">
                    <span className="metric-val text-orange"><AnimatedCounter value={12} suffix=" Days" /></span>
                    <span className="metric-lbl">Daily Streak</span>
                  </div>
                </div>
              )}

              {activeMetricMode === 'pro' && (
                <div className="metrics-display-grid page-fade-in">
                  <div className="metric-tile">
                    <span className="metric-val text-pro"><AnimatedCounter value={428} /></span>
                    <span className="metric-lbl">Corporate Terms</span>
                  </div>
                  <div className="metric-tile">
                    <span className="metric-val text-cyan"><AnimatedCounter value={94} suffix="%" /></span>
                    <span className="metric-lbl">Executive Fluency</span>
                  </div>
                  <div className="metric-tile">
                    <span className="metric-val text-emerald"><AnimatedCounter value={3} /> Tracks</span>
                    <span className="metric-lbl">Boardroom Tracks</span>
                  </div>
                </div>
              )}

              <div className="capability-clarity-note">
                <CheckCircle2 size={13} className="text-green" />
                <span>Active: Live local storage session progress counters & accuracy tracking.</span>
              </div>
            </div>
          </div>

          {/* ========================================================
              FEATURE 6: Engaging Experiences
             ======================================================== */}
          <div className="usp-card-box card card-accent-gradient" id="feature-engaging-experiences">
            <div className="usp-card-header">
              <div className="icon-pill bg-purple-soft">
                <Gamepad2 size={22} className="text-purple" />
              </div>
              <div className="card-status-badges">
                <span className="status-badge badge-active">Live Feature</span>
                <span className="card-order-num">06</span>
              </div>
            </div>

            <h3 className="usp-feature-title">6. Engaging Experiences</h3>
            <p className="usp-feature-desc">
              Age-appropriate activities and interaction patterns for all three user groups: playful cartoon games for children, clean 3D flipcards for adults, and executive simulation audio for professionals.
            </p>

            {/* Interactive Widget 6 */}
            <div className="feature-interactive-widget">
              <div className="widget-tab-row">
                <button
                  type="button"
                  onClick={() => { setEngagingMode('kids'); sounds.playPop(); }}
                  className={`widget-tab-btn ${engagingMode === 'kids' ? 'active-kid' : ''}`}
                >
                  Kids Game Card
                </button>
                <button
                  type="button"
                  onClick={() => { setEngagingMode('adults'); sounds.playClick(); }}
                  className={`widget-tab-btn ${engagingMode === 'adults' ? 'active-adult' : ''}`}
                >
                  Adults 3D Flip Card
                </button>
                <button
                  type="button"
                  onClick={() => { setEngagingMode('pro'); sounds.playClick(); }}
                  className={`widget-tab-btn ${engagingMode === 'pro' ? 'active-pro' : ''}`}
                >
                  Pro Track Audio
                </button>
              </div>

              {/* Kids Interactive Mode */}
              {engagingMode === 'kids' && (
                <div className="engaging-box kid-engage-box page-fade-in">
                  <div className="kid-mini-mascot-row">
                    <span className="kid-mascot-emoji">🦁</span>
                    <div>
                      <strong className="kid-bubble-title">Safari Animals Game</strong>
                      <p className="kid-bubble-sub">Touch the lion to hear its roar and practice words!</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => { sounds.playCheer(); sounds.speakText('Lion! Roar!'); }}
                    className="btn-bubble-sample"
                  >
                    <span>🦁 Tap to Play Lion Audio</span>
                  </button>
                </div>
              )}

              {/* Adults Interactive Mode (3D Flip Card) */}
              {engagingMode === 'adults' && (
                <div className="engaging-box adult-engage-box page-fade-in">
                  <div
                    className={`mini-flip-card ${flipCardFlipped ? 'flipped' : ''}`}
                    onClick={() => { setFlipCardFlipped(!flipCardFlipped); sounds.playClick(); }}
                  >
                    <div className="mini-flip-inner">
                      <div className="mini-flip-front">
                        <span className="flip-prompt">Click to flip 🔄</span>
                        <strong className="flip-word">Ubiquitous</strong>
                        <span className="flip-phonetic">/juːˈbɪk.wɪ.təs/</span>
                      </div>
                      <div className="mini-flip-back">
                        <span className="flip-back-tag">Definition</span>
                        <p className="flip-def">Present, appearing, or found everywhere.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Professionals Interactive Mode */}
              {engagingMode === 'pro' && (
                <div className="engaging-box pro-engage-box page-fade-in">
                  <div className="pro-brief-row">
                    <ShieldCheck size={18} className="text-cyan" />
                    <span className="pro-brief-title">Boardroom Articulation Drill</span>
                  </div>
                  <p className="pro-sample-quote">
                    "The perspicacious CFO anticipated the liquidity crunch six quarters in advance."
                  </p>
                  <button
                    type="button"
                    onClick={() => playVoice('The perspicacious CFO anticipated the liquidity crunch six quarters in advance.')}
                    className="pro-voice-action-btn"
                  >
                    <Volume2 size={14} />
                    <span>Play Executive Voice Articulation</span>
                  </button>
                </div>
              )}

              <div className="capability-clarity-note">
                <CheckCircle2 size={13} className="text-green" />
                <span>Active: Distinct UI styles, audio speech synthesis & interaction designs.</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      <style>{`
        .why-vocabbridge-section {
          padding: 6rem 0;
          background: #FFFFFF;
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
        }

        .section-head {
          max-width: 860px;
          margin: 0 auto 3.5rem auto;
        }

        .section-title {
          font-family: var(--font-heading);
          font-size: clamp(2rem, 4vw, 2.75rem);
          font-weight: 800;
          color: #0F172A;
          letter-spacing: -0.02em;
          margin-bottom: 1rem;
        }

        .section-subtitle {
          font-family: var(--font-body);
          font-size: 1.1rem;
          color: #64748B;
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        /* Core USP Callout Bar */
        .core-usp-callout-bar {
          display: flex;
          align-items: center;
          gap: 1.25rem;
          padding: 1.5rem 1.75rem;
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-left: 5px solid var(--brand-primary);
          border-radius: var(--radius-md);
          text-align: left;
        }

        .usp-callout-icon {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-sm);
          background: #EEF2FF;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .text-brand { color: var(--brand-primary); }

        .usp-callout-label {
          display: block;
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: var(--brand-primary);
          margin-bottom: 0.25rem;
        }

        .usp-callout-quote {
          font-size: 1.025rem;
          font-weight: 600;
          color: #1E293B;
          line-height: 1.5;
          margin: 0;
        }

        /* Grid */
        .usp-features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        @media (max-width: 900px) {
          .usp-features-grid {
            grid-template-columns: 1fr;
          }
        }

        .usp-card-box {
          background: #FFFFFF;
          border-radius: var(--radius-lg);
          padding: 2.25rem 2rem;
          border: 1px solid var(--border-color);
          box-shadow: 0 4px 20px rgba(15, 23, 42, 0.04);
          display: flex;
          flex-direction: column;
          transition: all 0.3s ease;
        }

        .usp-card-box:hover {
          box-shadow: 0 16px 36px rgba(15, 23, 42, 0.09);
          transform: translateY(-3px);
        }

        /* Card Header */
        .usp-card-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .icon-pill {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .bg-purple-soft { background: #F5F3FF; }
        .bg-blue-soft { background: #EFF6FF; }
        .bg-green-soft { background: #ECFDF5; }
        .bg-orange-soft { background: #FFFBEB; }
        .bg-indigo-soft { background: #EEF2FF; }

        .text-purple { color: #7C3AED; }
        .text-blue { color: #2563EB; }
        .text-green { color: #10B981; }
        .text-orange { color: #F59E0B; }
        .text-indigo { color: #4F46E5; }
        .text-pro { color: #0284C7; }
        .text-cyan { color: #06B6D4; }
        .text-emerald { color: #10B981; }

        .card-status-badges {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .status-badge {
          font-size: 0.725rem;
          font-weight: 700;
          padding: 0.2rem 0.6rem;
          border-radius: var(--radius-pill);
        }

        .badge-active {
          background: #ECFDF5;
          color: #059669;
          border: 1px solid #A7F3D0;
        }

        .card-order-num {
          font-family: var(--font-heading);
          font-size: 1.35rem;
          font-weight: 800;
          color: #CBD5E1;
        }

        .usp-feature-title {
          font-family: var(--font-heading);
          font-size: 1.45rem;
          font-weight: 800;
          color: #0F172A;
          margin-bottom: 0.65rem;
        }

        .usp-feature-desc {
          font-size: 0.95rem;
          color: #64748B;
          line-height: 1.55;
          margin-bottom: 1.5rem;
        }

        /* Interactive Widget Styling */
        .feature-interactive-widget {
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-md);
          padding: 1.25rem;
          margin-top: auto;
        }

        .widget-tab-row {
          display: flex;
          gap: 0.4rem;
          margin-bottom: 0.85rem;
          overflow-x: auto;
        }

        .widget-tab-btn {
          flex: 1;
          padding: 0.45rem 0.65rem;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-xs);
          font-size: 0.775rem;
          font-weight: 600;
          color: #475569;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s ease;
        }

        .widget-tab-btn:hover {
          background: #F1F5F9;
        }

        .widget-tab-btn.active-kid {
          background: #FF5A5F;
          color: #FFFFFF;
          border-color: #FF5A5F;
        }

        .widget-tab-btn.active-adult {
          background: #6366F1;
          color: #FFFFFF;
          border-color: #6366F1;
        }

        .widget-tab-btn.active-pro {
          background: #0891B2;
          color: #FFFFFF;
          border-color: #0891B2;
        }

        .widget-tab-btn.active-green {
          background: #10B981;
          color: #FFFFFF;
          border-color: #10B981;
        }

        /* Level Pills */
        .level-pills-row {
          display: flex;
          gap: 0.4rem;
          margin-bottom: 0.85rem;
          flex-wrap: wrap;
        }

        .level-pill-btn {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-pill);
          padding: 0.25rem 0.65rem;
          font-size: 0.725rem;
          font-weight: 600;
          color: #64748B;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .level-pill-btn.pill-selected {
          background: #0F172A;
          color: #FFFFFF;
          border-color: #0F172A;
        }

        /* Widget Output Box */
        .widget-output-box {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-sm);
          padding: 1rem;
          margin-bottom: 0.85rem;
        }

        .output-row-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.4rem;
        }

        .output-tag {
          font-size: 0.725rem;
          font-weight: 700;
          color: #6366F1;
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .audio-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: #F1F5F9;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-pill);
          padding: 0.2rem 0.55rem;
          font-size: 0.75rem;
          font-weight: 600;
          cursor: pointer;
        }

        .audio-chip:hover {
          background: #0F172A;
          color: #FFFFFF;
        }

        .output-word-row {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
          margin-bottom: 0.35rem;
        }

        .output-word-term {
          font-size: 1.35rem;
          font-weight: 800;
          color: #0F172A;
        }

        .output-word-type {
          font-size: 0.825rem;
          color: #64748B;
          font-style: italic;
        }

        .output-context-desc {
          font-size: 0.85rem;
          color: #475569;
          margin: 0;
          line-height: 1.45;
        }

        /* LPT step tabs */
        .lpt-step-tabs {
          display: flex;
          gap: 0.4rem;
          margin-bottom: 0.85rem;
        }

        .lpt-tab-btn {
          flex: 1;
          padding: 0.45rem;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-xs);
          font-size: 0.8rem;
          font-weight: 700;
          color: #64748B;
          cursor: pointer;
        }

        .lpt-tab-btn.active-lpt {
          background: #2563EB;
          color: #FFFFFF;
          border-color: #2563EB;
        }

        .lpt-step-content-area {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-sm);
          padding: 1rem;
          margin-bottom: 0.85rem;
          min-height: 140px;
        }

        .lpt-def-text {
          font-size: 0.875rem;
          color: #334155;
          margin: 0.4rem 0;
        }

        .lpt-example-quote {
          font-size: 0.825rem;
          color: #64748B;
          font-style: italic;
          border-left: 2px solid #CBD5E1;
          padding-left: 0.65rem;
          margin: 0.5rem 0 0 0;
        }

        .lpt-instruction {
          font-size: 0.8rem;
          font-weight: 700;
          color: #475569;
          margin-bottom: 0.4rem;
        }

        .lpt-sentence-box {
          font-size: 0.9rem;
          font-weight: 600;
          color: #0F172A;
          margin-bottom: 0.75rem;
        }

        .options-choice-grid {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .choice-opt-btn {
          padding: 0.45rem 0.85rem;
          background: #F8FAFC;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-xs);
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .choice-opt-btn:hover {
          border-color: #94A3B8;
        }

        .choice-opt-btn.choice-correct {
          background: #ECFDF5;
          border-color: #10B981;
          color: #065F46;
        }

        .choice-opt-btn.choice-wrong {
          background: #FEF2F2;
          border-color: #EF4444;
          color: #991B1B;
        }

        .feedback-badge {
          display: inline-block;
          margin-top: 0.65rem;
          font-size: 0.775rem;
          font-weight: 700;
        }

        .feedback-success { color: #059669; }

        /* Scenario Box */
        .scenario-card-view {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-sm);
          padding: 1rem;
          margin-bottom: 0.85rem;
        }

        .scenario-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.4rem;
        }

        .scenario-badge {
          font-size: 0.725rem;
          font-weight: 700;
          color: #10B981;
        }

        .target-chip {
          font-size: 0.775rem;
          color: #475569;
        }

        .scenario-context-tag {
          font-size: 0.8rem;
          font-weight: 600;
          color: #0F172A;
          margin-bottom: 0.5rem;
        }

        .scenario-snippet-box {
          background: #F8FAFC;
          border-left: 3px solid #10B981;
          padding: 0.65rem 0.85rem;
          border-radius: 4px;
          margin-bottom: 0.65rem;
        }

        .scenario-text {
          font-size: 0.85rem;
          color: #334155;
          line-height: 1.45;
          margin: 0;
        }

        .scenario-takeaway-row {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.775rem;
          color: #059669;
          font-weight: 600;
        }

        /* Revision Items */
        .revision-items-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 0.85rem;
        }

        .revision-word-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-sm);
          padding: 0.65rem 0.85rem;
        }

        .rev-word-meta {
          display: flex;
          align-items: center;
          gap: 0.65rem;
        }

        .rev-word-title {
          font-weight: 700;
          font-size: 0.925rem;
          color: #0F172A;
        }

        .rev-diff-tag {
          font-size: 0.675rem;
          font-weight: 700;
          padding: 0.15rem 0.5rem;
          border-radius: var(--radius-pill);
        }

        .diff-hard { background: #FEF2F2; color: #EF4444; }
        .diff-medium { background: #FFFBEB; color: #D97706; }
        .diff-easy { background: #ECFDF5; color: #10B981; }

        .rev-word-action {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .rev-status-pill {
          font-size: 0.725rem;
          font-weight: 600;
          padding: 0.2rem 0.5rem;
          border-radius: var(--radius-pill);
        }

        .status-due { background: #FFF7ED; color: #EA580C; }
        .status-mastered { background: #ECFDF5; color: #059669; }

        .btn-mark-mastered {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          background: #F1F5F9;
          border: 1px solid #CBD5E1;
          border-radius: var(--radius-pill);
          padding: 0.25rem 0.6rem;
          font-size: 0.725rem;
          font-weight: 700;
          cursor: pointer;
        }

        .btn-mark-mastered:hover {
          background: #10B981;
          color: #FFFFFF;
          border-color: #10B981;
        }

        /* Metrics Grid */
        .metrics-display-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.65rem;
          margin-bottom: 0.85rem;
        }

        .metric-tile {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-sm);
          padding: 0.85rem;
          text-align: center;
        }

        .metric-val {
          display: block;
          font-family: var(--font-heading);
          font-size: 1.45rem;
          font-weight: 800;
          margin-bottom: 0.2rem;
        }

        .metric-lbl {
          font-size: 0.725rem;
          color: #64748B;
          font-weight: 600;
        }

        /* Engaging Boxes */
        .engaging-box {
          background: #FFFFFF;
          border: 1px solid #E2E8F0;
          border-radius: var(--radius-sm);
          padding: 1rem;
          margin-bottom: 0.85rem;
          min-height: 120px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .kid-mini-mascot-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 0.75rem;
        }

        .kid-mascot-emoji { font-size: 2rem; }

        .kid-bubble-title {
          display: block;
          font-size: 0.95rem;
          color: #232946;
        }

        .kid-bubble-sub {
          font-size: 0.8rem;
          color: #64748B;
          margin: 0;
        }

        .btn-bubble-sample {
          background: #FFC000;
          border: 2px solid #232946;
          box-shadow: 0 4px 0 #232946;
          border-radius: var(--radius-pill);
          padding: 0.6rem 1rem;
          font-weight: 700;
          font-size: 0.85rem;
          cursor: pointer;
          color: #232946;
        }

        .btn-bubble-sample:active {
          transform: translateY(2px);
          box-shadow: 0 2px 0 #232946;
        }

        /* Mini Flip Card */
        .mini-flip-card {
          width: 100%;
          height: 110px;
          perspective: 1000px;
          cursor: pointer;
        }

        .mini-flip-inner {
          position: relative;
          width: 100%;
          height: 100%;
          text-align: center;
          transition: transform 0.5s;
          transform-style: preserve-3d;
        }

        .mini-flip-card.flipped .mini-flip-inner {
          transform: rotateY(180deg);
        }

        .mini-flip-front, .mini-flip-back {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-sm);
          padding: 0.75rem;
        }

        .mini-flip-front {
          background: #EEF2FF;
          border: 1px solid #C7D2FE;
        }

        .mini-flip-back {
          background: #0F172A;
          color: #FFFFFF;
          transform: rotateY(180deg);
        }

        .flip-prompt {
          font-size: 0.7rem;
          color: #6366F1;
          font-weight: 700;
        }

        .flip-word {
          font-size: 1.25rem;
          font-weight: 800;
          color: #1E1B4B;
        }

        .flip-phonetic {
          font-size: 0.8rem;
          color: #64748B;
        }

        .flip-back-tag {
          font-size: 0.7rem;
          color: #94A3B8;
          text-transform: uppercase;
        }

        .flip-def {
          font-size: 0.85rem;
          margin: 0.25rem 0 0;
          color: #E2E8F0;
        }

        /* Pro sample */
        .pro-brief-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.4rem;
        }

        .pro-brief-title {
          font-size: 0.825rem;
          font-weight: 700;
          color: #0891B2;
        }

        .pro-sample-quote {
          font-size: 0.825rem;
          color: #334155;
          font-style: italic;
          margin-bottom: 0.75rem;
        }

        .pro-voice-action-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          background: #0891B2;
          color: #FFFFFF;
          border: none;
          border-radius: var(--radius-xs);
          padding: 0.5rem 0.85rem;
          font-size: 0.775rem;
          font-weight: 700;
          cursor: pointer;
        }

        /* Capability Clarity Note */
        .capability-clarity-note {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-size: 0.75rem;
          color: #64748B;
          line-height: 1.4;
          background: rgba(255, 255, 255, 0.75);
          padding: 0.45rem 0.7rem;
          border-radius: 6px;
          border: 1px dashed #CBD5E1;
        }
      `}</style>
    </section>
  )
}
