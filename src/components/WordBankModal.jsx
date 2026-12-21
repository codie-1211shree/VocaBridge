import React, { useState, useMemo, useEffect } from 'react'
import {
  X,
  Search,
  BookOpen,
  Volume2,
  Sparkles,
  Gamepad2,
  User,
  Briefcase,
  CheckCircle2,
  Filter,
  Check,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Award,
  Layers,
  ArrowRight
} from 'lucide-react'
import confetti from 'canvas-confetti'
import { sounds } from '../utils/soundEffects'
import backendApi from '../services/backendApi'

export default function WordBankModal({ isOpen, onClose, activeUserId, persona = 'normal', isKidLocked = false }) {
  const isKidMode = isKidLocked || persona === 'kid'
  const [activeCategory, setActiveCategory] = useState(isKidMode ? 'kid' : 'all')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedSubcategory, setSelectedSubcategory] = useState('')
  const [currentPage, setCurrentPage] = useState(1)
  const [expandedQuizId, setExpandedQuizId] = useState(null)
  const [quizAnswers, setQuizAnswers] = useState({}) // wordId -> selectedOptionIndex
  const [masteredWords, setMasteredWords] = useState(() => {
    if (!activeUserId) return new Set()
    const prog = backendApi.vocab.getUserProgress(activeUserId)
    return new Set(prog.masteredIds || [])
  })

  // Hydrate mastered words from SQLite when modal opens
  useEffect(() => {
    if (isKidMode) {
      setActiveCategory('kid')
      setSelectedSubcategory('')
    }
    if (isOpen && activeUserId) {
      backendApi.revision.getQueue()
        .then((res) => {
          setMasteredWords(new Set((res.mastered || []).map((w) => w.id)))
        })
        .catch(() => {})
    }
  }, [isKidMode, isOpen, activeUserId])

  // Query words with current filters (Hook must be called unconditionally before any early returns)
  const { items: words, total, totalPages } = useMemo(() => {
    if (!isOpen) return { items: [], total: 0, totalPages: 1 }
    return backendApi.vocab.getWords({
      category: isKidMode ? 'kid' : activeCategory,
      subcategory: selectedSubcategory,
      search: searchTerm,
      page: currentPage,
      limit: 24
    })
  }, [isOpen, isKidMode, activeCategory, selectedSubcategory, searchTerm, currentPage])

  if (!isOpen) return null

  const stats = backendApi.vocab.getStats()
  const subcategories = backendApi.vocab.getSubcategories(isKidMode ? 'kid' : activeCategory)

  const handleCategorySwitch = (cat) => {
    if (isKidMode && cat !== 'kid') {
      sounds.playBoing()
      return
    }
    sounds.playClick()
    setActiveCategory(cat)
    setSelectedSubcategory('')
    setCurrentPage(1)
  }

  const handleSpeak = (text) => {
    sounds.playClick()
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.9
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleToggleMastered = (wordId) => {
    sounds.playPop()
    setMasteredWords((prev) => {
      const next = new Set(prev)
      if (next.has(wordId)) {
        next.delete(wordId)
      } else {
        next.add(wordId)
        sounds.playCheer()
        try {
          confetti({ particleCount: 40, spread: 50, origin: { y: 0.7 } })
        } catch (e) {}
        if (activeUserId) {
          backendApi.vocab.markWordMastered(activeUserId, wordId)
        }
      }
      return next
    })
  }

  const handleSelectQuizAnswer = (word, optionIndex) => {
    sounds.playClick()
    setQuizAnswers((prev) => ({ ...prev, [word.id]: optionIndex }))

    if (optionIndex === word.quiz.answerIndex) {
      sounds.playCheer()
      try {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } })
      } catch (e) {}
      if (activeUserId) {
        backendApi.vocab.markWordMastered(activeUserId, word.id)
        setMasteredWords((prev) => new Set([...prev, word.id]))
      }
    } else {
      sounds.playBoing()
    }
  }

  return (
    <div className="wordbank-backdrop" onClick={onClose}>
      <div className="wordbank-modal-card page-fade-in" onClick={(e) => e.stopPropagation()}>
        
        {/* Top Sticky Header */}
        <div className="wordbank-header">
          <div className="wordbank-title-group">
            <div className="header-badge-row">
              {isKidMode ? (
                <span className="database-pill kid-badge-pill">
                  <Gamepad2 size={15} />
                  <span>Kids Safe Lexicon: 350 Adventure Words</span>
                </span>
              ) : (
                <>
                  <span className="database-pill">
                    <BookOpen size={15} />
                    <span>Backend Lexicon: {stats.totalWords} Live Words</span>
                  </span>
                  <span className="stats-breakdown-pill">
                    🦁 Kids: {stats.kidsCount} • 🎓 Adults: {stats.normalCount} • 💼 Pro: {stats.professionalCount}
                  </span>
                </>
              )}
            </div>
            <h2 className="wordbank-heading">
              {isKidMode ? '🦁 WonderKids 350 Adventure Word Bank' : '1,000+ Word Comprehensive Bank'}
            </h2>
            <p className="wordbank-sub">
              {isKidMode
                ? 'Discover fun words, listen to cheerful pronunciations, and test your skills to collect shiny stars!'
                : 'Explore, pronounce, test, and master all categorized words powered by the VocabBridge backend'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="wordbank-close-btn"
            aria-label="Close word bank"
          >
            <X size={22} />
          </button>
        </div>

        {/* Filter Controls Bar */}
        <div className="wordbank-controls">
          
          {/* Persona Filter Tabs - Locked and restricted when in Kid Mode */}
          {isKidMode ? (
            <div className="category-tabs-group kid-locked-tabs">
              <span className="kid-locked-indicator">
                <Gamepad2 size={16} />
                <span>🦁 Kids Mode Only (350 Adventure Words)</span>
              </span>
            </div>
          ) : (
            <div className="category-tabs-group">
              <button
                type="button"
                onClick={() => handleCategorySwitch('all')}
                className={`cat-tab-btn ${activeCategory === 'all' ? 'active-all' : ''}`}
              >
                <Layers size={15} />
                <span>All 1,050 Words</span>
              </button>

              <button
                type="button"
                onClick={() => handleCategorySwitch('kid')}
                className={`cat-tab-btn ${activeCategory === 'kid' ? 'active-kid' : ''}`}
              >
                <Gamepad2 size={15} />
                <span>Kids (350)</span>
              </button>

              <button
                type="button"
                onClick={() => handleCategorySwitch('normal')}
                className={`cat-tab-btn ${activeCategory === 'normal' ? 'active-normal' : ''}`}
              >
                <User size={15} />
                <span>Adults (350)</span>
              </button>

              <button
                type="button"
                onClick={() => handleCategorySwitch('professional')}
                className={`cat-tab-btn ${activeCategory === 'professional' ? 'active-pro' : ''}`}
              >
                <Briefcase size={15} />
                <span>Executive (350)</span>
              </button>
            </div>
          )}

          {/* Search & Subcategory Controls */}
          <div className="search-filter-row">
            <div className="search-input-wrap">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1)
                }}
                placeholder="Search across 1,050 words, definitions, or themes..."
                className="search-input"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="clear-search-btn"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Subcategory Filter Dropdown */}
            {subcategories.length > 0 && (
              <div className="subcategory-select-wrap">
                <Filter size={15} className="filter-icon" />
                <select
                  value={selectedSubcategory}
                  onChange={(e) => {
                    setSelectedSubcategory(e.target.value)
                    setCurrentPage(1)
                  }}
                  className="subcategory-select"
                >
                  <option value="">All Subcategories ({subcategories.length} Topics)</option>
                  {subcategories.map((sc) => (
                    <option key={sc} value={sc}>
                      {sc}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>

        {/* Results Counter & Pagination Status */}
        <div className="results-status-bar">
          <span>
            Showing <strong>{words.length}</strong> of <strong>{total}</strong> matched words (Page {currentPage} of {totalPages || 1})
          </span>
          <span className="mastered-count-tag">
            <CheckCircle2 size={14} className="text-emerald" />
            <span>{masteredWords.size} Words Mastered</span>
          </span>
        </div>

        {/* Words Grid Container */}
        <div className="words-cards-grid">
          {words.length === 0 ? (
            <div className="empty-results-box">
              <BookOpen size={48} className="empty-icon" />
              <h3>No words found matching "{searchTerm}"</h3>
              <p>Try searching another keyword or clearing subcategory filters.</p>
              <button
                type="button"
                onClick={() => { setSearchTerm(''); setSelectedSubcategory(''); }}
                className="btn btn-secondary mt-3"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            words.map((item) => {
              const isMastered = masteredWords.has(item.id)
              const isQuizOpen = expandedQuizId === item.id
              const selectedAnswer = quizAnswers[item.id]

              return (
                <div
                  key={item.id}
                  className={`vocab-word-card ${isMastered ? 'card-mastered' : ''} theme-card-${item.category}`}
                >
                  <div className="card-top-meta">
                    <div className="word-heading-wrap">
                      <div className="word-text-row">
                        {item.emoji && <span className="word-emoji">{item.emoji}</span>}
                        <h3 className="word-title">{item.word}</h3>
                        <button
                          type="button"
                          onClick={() => handleSpeak(item.word)}
                          className="btn-pronounce-audio"
                          title="Listen to pronunciation"
                        >
                          <Volume2 size={16} />
                        </button>
                      </div>
                      <div className="phonetic-badges">
                        {item.phonetic && <span className="phonetic-tag">{item.phonetic}</span>}
                        {item.pos && <span className="pos-tag">{item.pos}</span>}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleMastered(item.id)}
                      className={`btn-mastery-toggle ${isMastered ? 'active' : ''}`}
                      title={isMastered ? 'Mastered!' : 'Mark as Mastered'}
                    >
                      {isMastered ? <Check size={16} /> : <Award size={16} />}
                    </button>
                  </div>

                  <span className="subcategory-pill">{item.subcategory}</span>

                  <p className="word-definition">{item.definition || item.simpleDefinition}</p>

                  {item.example && (
                    <div className="word-example-box">
                      <span className="example-label">Example:</span>
                      <p className="example-text">"{item.example}"</p>
                    </div>
                  )}

                  {item.executiveContext && (
                    <div className="exec-context-box">
                      <span className="exec-label">Executive Context:</span>
                      <p className="exec-text">{item.executiveContext}</p>
                    </div>
                  )}

                  {item.synonyms && item.synonyms.length > 0 && (
                    <div className="synonyms-wrap">
                      <span className="synonyms-lbl">Synonyms:</span>
                      <div className="synonyms-list">
                        {item.synonyms.map((s) => (
                          <span key={s} className="synonym-chip">
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Interactive Word Mini-Quiz */}
                  {item.quiz && (
                    <div className="word-quiz-drawer">
                      <button
                        type="button"
                        onClick={() => setExpandedQuizId(isQuizOpen ? null : item.id)}
                        className="btn-toggle-quiz"
                      >
                        <HelpCircle size={14} />
                        <span>{isQuizOpen ? 'Hide Quiz' : 'Test Yourself on this Word'}</span>
                      </button>

                      {isQuizOpen && (
                        <div className="inline-quiz-box page-fade-in">
                          <p className="quiz-question-text">{item.quiz.question}</p>
                          <div className="quiz-options-list">
                            {item.quiz.options.map((opt, oIdx) => {
                              const isChosen = selectedAnswer === oIdx
                              const isCorrect = oIdx === item.quiz.answerIndex
                              let btnClass = 'quiz-opt-btn'
                              if (selectedAnswer !== undefined) {
                                if (isCorrect) btnClass += ' opt-correct'
                                else if (isChosen) btnClass += ' opt-incorrect'
                              }

                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() => handleSelectQuizAnswer(item, oIdx)}
                                  className={btnClass}
                                >
                                  <span>{opt}</span>
                                  {selectedAnswer !== undefined && isCorrect && <Check size={14} />}
                                </button>
                              )
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                </div>
              )
            })
          )}
        </div>

        {/* Pagination Bar */}
        {totalPages > 1 && (
          <div className="wordbank-pagination">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => {
                setCurrentPage((p) => Math.max(1, p - 1))
                sounds.playClick()
              }}
              className="pagination-nav-btn"
            >
              <ChevronLeft size={16} />
              <span>Previous</span>
            </button>

            <span className="pagination-info">
              Page <strong>{currentPage}</strong> of <strong>{totalPages}</strong>
            </span>

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => {
                setCurrentPage((p) => Math.min(totalPages, p + 1))
                sounds.playClick()
              }}
              className="pagination-nav-btn"
            >
              <span>Next</span>
              <ChevronRight size={16} />
            </button>
          </div>
        )}

      </div>

      <style>{`
        .wordbank-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          z-index: 1050;
        }

        .wordbank-modal-card {
          width: 100%;
          max-width: 1200px;
          height: 92vh;
          background: #0B0F19;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 28px;
          display: flex;
          flex-direction: column;
          color: #F8FAFC;
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.8), 0 0 50px rgba(99, 102, 241, 0.15);
          overflow: hidden;
        }

        .wordbank-header {
          padding: 1.5rem 2rem 1.25rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          background: rgba(15, 23, 42, 0.6);
        }

        .header-badge-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
          margin-bottom: 0.5rem;
        }

        .database-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(99, 102, 241, 0.2);
          border: 1px solid rgba(99, 102, 241, 0.4);
          color: #A5B4FC;
          font-size: 0.8rem;
          font-weight: 700;
          padding: 0.3rem 0.75rem;
          border-radius: 9999px;
        }

        .stats-breakdown-pill {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #CBD5E1;
          font-size: 0.775rem;
          font-weight: 600;
          padding: 0.3rem 0.75rem;
          border-radius: 9999px;
        }

        .wordbank-heading {
          font-size: 1.5rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 0.25rem;
        }

        .wordbank-sub {
          font-size: 0.85rem;
          color: #94A3B8;
        }

        .wordbank-close-btn {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #94A3B8;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .wordbank-close-btn:hover {
          background: rgba(239, 68, 68, 0.2);
          color: #EF4444;
          transform: rotate(90deg);
        }

        .wordbank-controls {
          padding: 1.25rem 2rem;
          background: rgba(15, 23, 42, 0.4);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .category-tabs-group {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .cat-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.55rem 1rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          color: #94A3B8;
          font-size: 0.825rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .cat-tab-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #FFFFFF;
        }

        .cat-tab-btn.active-all {
          background: rgba(255, 255, 255, 0.18);
          color: #FFFFFF;
          border-color: rgba(255, 255, 255, 0.35);
        }

        .cat-tab-btn.active-kid {
          background: rgba(255, 107, 107, 0.25);
          color: #FF8787;
          border-color: #FF6B6B;
        }

        .kid-badge-pill {
          background: rgba(255, 107, 107, 0.18) !important;
          color: #FF8787 !important;
          border-color: rgba(255, 107, 107, 0.35) !important;
        }

        .kid-locked-tabs {
          display: flex;
          align-items: center;
        }

        .kid-locked-indicator {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 8px 18px;
          background: rgba(255, 107, 107, 0.18);
          border: 1.5px solid #FF6B6B;
          border-radius: 9999px;
          color: #FFA8A8;
          font-weight: 700;
          font-size: 0.88rem;
          box-shadow: 0 2px 8px rgba(255, 107, 107, 0.15);
        }

        .cat-tab-btn.active-normal {
          background: rgba(99, 102, 241, 0.25);
          color: #A5B4FC;
          border-color: #6366F1;
        }

        .cat-tab-btn.active-pro {
          background: rgba(0, 240, 255, 0.2);
          color: #67E8F9;
          border-color: #00F0FF;
        }

        .search-filter-row {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .search-input-wrap {
          flex: 1;
          min-width: 280px;
          position: relative;
          display: flex;
          align-items: center;
        }

        .search-icon {
          position: absolute;
          left: 14px;
          color: #64748B;
        }

        .search-input {
          width: 100%;
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 12px;
          padding: 0.65rem 2.5rem 0.65rem 2.6rem;
          color: #FFFFFF;
          font-size: 0.875rem;
          transition: all 0.2s ease;
        }

        .search-input:focus {
          outline: none;
          border-color: #6366F1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.25);
        }

        .clear-search-btn {
          position: absolute;
          right: 12px;
          background: rgba(255, 255, 255, 0.1);
          border: none;
          color: #94A3B8;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        }

        .subcategory-select-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .filter-icon {
          position: absolute;
          left: 14px;
          color: #64748B;
        }

        .subcategory-select {
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 12px;
          padding: 0.65rem 1.25rem 0.65rem 2.4rem;
          color: #CBD5E1;
          font-size: 0.825rem;
          cursor: pointer;
        }

        .subcategory-select:focus {
          outline: none;
          border-color: #6366F1;
        }

        .results-status-bar {
          padding: 0.75rem 2rem;
          background: rgba(15, 23, 42, 0.3);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 0.8rem;
          color: #94A3B8;
        }

        .mastered-count-tag {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          color: #34D399;
          font-weight: 700;
        }

        .words-cards-grid {
          flex: 1;
          overflow-y: auto;
          padding: 1.5rem 2rem;
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 1.25rem;
          align-content: start;
        }

        .vocab-word-card {
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 18px;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          transition: all 0.25s ease;
        }

        .vocab-word-card:hover {
          transform: translateY(-3px);
          border-color: rgba(255, 255, 255, 0.2);
          box-shadow: 0 12px 24px -6px rgba(0, 0, 0, 0.5);
        }

        .card-mastered {
          border-color: rgba(16, 185, 129, 0.4);
          background: rgba(16, 185, 129, 0.05);
        }

        .card-top-meta {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .word-text-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .word-emoji {
          font-size: 1.4rem;
        }

        .word-title {
          font-size: 1.2rem;
          font-weight: 800;
          color: #FFFFFF;
        }

        .btn-pronounce-audio {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #94A3B8;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-pronounce-audio:hover {
          background: #6366F1;
          color: #FFFFFF;
        }

        .phonetic-badges {
          display: flex;
          gap: 0.4rem;
          margin-top: 0.25rem;
        }

        .phonetic-tag {
          font-size: 0.725rem;
          color: #94A3B8;
          font-family: monospace;
        }

        .pos-tag {
          font-size: 0.675rem;
          color: #64748B;
          text-transform: uppercase;
          font-weight: 700;
        }

        .btn-mastery-toggle {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #64748B;
          width: 34px;
          height: 34px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-mastery-toggle:hover {
          color: #FFFFFF;
          border-color: rgba(255, 255, 255, 0.3);
        }

        .btn-mastery-toggle.active {
          background: #10B981;
          border-color: #10B981;
          color: #FFFFFF;
        }

        .subcategory-pill {
          align-self: flex-start;
          background: rgba(255, 255, 255, 0.06);
          padding: 0.2rem 0.6rem;
          border-radius: 6px;
          font-size: 0.725rem;
          font-weight: 700;
          color: #94A3B8;
        }

        .word-definition {
          font-size: 0.875rem;
          line-height: 1.5;
          color: #E2E8F0;
        }

        .word-example-box {
          background: rgba(0, 0, 0, 0.25);
          border-left: 3px solid #6366F1;
          padding: 0.6rem 0.75rem;
          border-radius: 6px;
        }

        .example-label {
          display: block;
          font-size: 0.675rem;
          font-weight: 800;
          color: #818CF8;
          text-transform: uppercase;
          margin-bottom: 0.2rem;
        }

        .example-text {
          font-size: 0.8rem;
          font-style: italic;
          color: #CBD5E1;
        }

        .exec-context-box {
          background: rgba(0, 240, 255, 0.05);
          border-left: 3px solid #00F0FF;
          padding: 0.6rem 0.75rem;
          border-radius: 6px;
        }

        .exec-label {
          display: block;
          font-size: 0.675rem;
          font-weight: 800;
          color: #38BDF8;
          text-transform: uppercase;
          margin-bottom: 0.2rem;
        }

        .exec-text {
          font-size: 0.8rem;
          color: #BAE6FD;
        }

        .synonyms-wrap {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          flex-wrap: wrap;
        }

        .synonyms-lbl {
          font-size: 0.725rem;
          color: #64748B;
          font-weight: 700;
        }

        .synonyms-list {
          display: flex;
          gap: 0.35rem;
          flex-wrap: wrap;
        }

        .synonym-chip {
          background: rgba(255, 255, 255, 0.06);
          padding: 0.15rem 0.45rem;
          border-radius: 4px;
          font-size: 0.725rem;
          color: #CBD5E1;
        }

        .word-quiz-drawer {
          margin-top: auto;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          padding-top: 0.6rem;
        }

        .btn-toggle-quiz {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: transparent;
          border: none;
          color: #818CF8;
          font-size: 0.775rem;
          font-weight: 700;
          cursor: pointer;
        }

        .btn-toggle-quiz:hover {
          color: #A5B4FC;
          text-decoration: underline;
        }

        .inline-quiz-box {
          margin-top: 0.6rem;
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 12px;
          padding: 0.75rem;
        }

        .quiz-question-text {
          font-size: 0.8rem;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 0.5rem;
        }

        .quiz-options-list {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .quiz-opt-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.45rem 0.65rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          color: #CBD5E1;
          font-size: 0.75rem;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s ease;
        }

        .quiz-opt-btn:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #FFFFFF;
        }

        .quiz-opt-btn.opt-correct {
          background: rgba(16, 185, 129, 0.25);
          border-color: #10B981;
          color: #6EE7B7;
          font-weight: 700;
        }

        .quiz-opt-btn.opt-incorrect {
          background: rgba(239, 68, 68, 0.25);
          border-color: #EF4444;
          color: #FCA5A5;
        }

        .empty-results-box {
          grid-column: 1 / -1;
          padding: 4rem 2rem;
          text-align: center;
          color: #64748B;
        }

        .empty-icon {
          margin-bottom: 1rem;
          color: #475569;
        }

        .wordbank-pagination {
          padding: 1rem 2rem;
          background: rgba(15, 23, 42, 0.6);
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .pagination-nav-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 8px;
          padding: 0.45rem 0.85rem;
          color: #CBD5E1;
          font-size: 0.825rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .pagination-nav-btn:hover:not(:disabled) {
          background: rgba(255, 255, 255, 0.15);
          color: #FFFFFF;
        }

        .pagination-nav-btn:disabled {
          opacity: 0.35;
          cursor: not-allowed;
        }

        .pagination-info {
          font-size: 0.85rem;
          color: #94A3B8;
        }
      `}</style>
    </div>
  )
}
