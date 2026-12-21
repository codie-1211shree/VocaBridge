import React, { useState, useEffect } from 'react'
import { MASCOTS, AGE_STAGES, getStageForAge } from '../../data/mascots'
import CartoonMascotSvg from './CartoonMascotSvg'
import { sounds } from '../../utils/soundEffects'
import TrophyModal from './TrophyModal'
import ParentZoneModal from './ParentZoneModal'

import backendApi from '../../services/backendApi'
import WordMatchingGame from './games/WordMatchingGame'
import SpellingChallengeGame from './games/SpellingChallengeGame'
import PictureQuizGame from './games/PictureQuizGame'
import LearnPracticeTestFlow from '../shared/LearnPracticeTestFlow'
import SmartRevisionPanel from '../shared/SmartRevisionPanel'
import ProgressIntelligencePanel from '../shared/ProgressIntelligencePanel'

// Games
import AnimalColorSafari from './games/AnimalColorSafari'
import BubblePopGame from './games/BubblePopGame'
import AbcCards from './games/AbcCards'
import MonsterMath from './games/MonsterMath'
import StoryQuest from './games/StoryQuest'
import MemoryMatch from './games/MemoryMatch'
import SpeedMathBlitz from './games/SpeedMathBlitz'
import ScienceTrivia from './games/ScienceTrivia'
import RobotCoder from './games/RobotCoder'
import DoodleStudio from './games/DoodleStudio'

import {
  Star,
  Flame,
  Volume2,
  VolumeX,
  Trophy,
  Shield,
  ArrowLeft,
  Sparkles,
  Play,
  RotateCcw,
  Smile,
  LogOut
} from 'lucide-react'

export default function KidsDashboard({ profile, onUpdateProfile, onRefreshUser, onLogout, onReturnToLanding, onOpenWordBank }) {
  const [activeAge, setActiveAge] = useState(profile?.age || 6)
  const [stars, setStars] = useState(profile?.stars || 0)
  const [streak, setStreak] = useState(profile?.streak || 1)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [activeTab, setActiveTab] = useState('games') // 'games' | 'daily' | 'revision' | 'progress'
  const [activeGameId, setActiveGameId] = useState(null)
  const [showTrophies, setShowTrophies] = useState(false)
  const [showParentZone, setShowParentZone] = useState(false)
  const [showExitConfirm, setShowExitConfirm] = useState(false)
  const [mascotQuote, setMascotQuote] = useState('')
  const [progressKey, setProgressKey] = useState(0)

  // Keep local stars/streak synced with backend user profile
  useEffect(() => {
    if (profile?.stars !== undefined) setStars(profile.stars)
    if (profile?.streak !== undefined) setStreak(profile.streak)
  }, [profile?.stars, profile?.streak])

  const activeMascot = MASCOTS.find((m) => m.id === profile?.mascotId) || MASCOTS[0]
  const currentStage = getStageForAge(activeAge)

  useEffect(() => {
    const quotes = [
      `Hey ${profile?.name}! Ready to collect more shiny stars today? ⭐`,
      `You are doing so fantastic, ${profile?.name}! Which game shall we play? 🎮`,
      `High-five, ${profile?.name}! Learning makes our brains super strong! 💪`,
      `Let's explore together! Click any game below to start! 🚀`
    ]
    setMascotQuote(quotes[Math.floor(Math.random() * quotes.length)])
  }, [profile?.name, activeAge])

  const syncFromUser = (updatedUser) => {
    if (updatedUser) {
      if (updatedUser.stars !== undefined) setStars(updatedUser.stars)
      if (updatedUser.streak !== undefined) setStreak(updatedUser.streak)
      if (onRefreshUser) onRefreshUser(updatedUser)
    }
    setProgressKey((k) => k + 1)
  }

  const handleEarnStars = async (amount = 2, topic = 'Kids Mini-Game') => {
    setStars((prev) => prev + amount)
    try {
      const res = await backendApi.activities.saveAttempt({
        activityType: activeGameId || 'kids_game',
        activityId: `${activeGameId || 'game'}-${Date.now()}`,
        topic,
        score: amount,
        maxScore: Math.max(amount, 3),
        starsAwarded: amount
      })
      syncFromUser(res.user)
    } catch {
      const updatedProfile = { ...profile, stars: stars + amount, age: activeAge }
      if (onUpdateProfile) onUpdateProfile(updatedProfile)
    }
  }

  const handleToggleSound = () => {
    const nextVal = !soundEnabled
    setSoundEnabled(nextVal)
    sounds.soundEnabled = nextVal
    sounds.voiceEnabled = nextVal
    if (nextVal) {
      sounds.playClick()
    }
  }

  const handleHighFive = () => {
    sounds.playCheer()
    sounds.speakText(`High five ${profile?.name}! You rock!`)
    setMascotQuote(`🖐️ HIGH FIVE ${profile?.name}! You are super awesome!`)
    handleEarnStars(1)
  }

  const handleStageSelect = (stageKey) => {
    sounds.playPop()
    if (stageKey === 'toddler') setActiveAge(4)
    else if (stageKey === 'explorer') setActiveAge(7)
    else setActiveAge(10)
  }

  const launchGame = (gameId) => {
    sounds.playPop()
    setActiveGameId(gameId)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const closeGame = () => {
    sounds.playClick()
    setActiveGameId(null)
  }

  // Define games for each age stage
  const getGamesForStage = () => {
    if (activeAge <= 5) {
      return [
        {
          id: 'safari',
          title: 'Animal & Color Safari',
          subtitle: 'Touch animals, hear sounds & learn colors!',
          emoji: '🦁',
          color: '#FF6B6B',
          bgColor: '#FFE3E3',
          badge: 'Ages 3-5'
        },
        {
          id: 'bubble',
          title: 'Bubble Pop 1-2-3',
          subtitle: 'Pop numbered bubbles in sequence with cheerful pops!',
          emoji: '🫧',
          color: '#339AF0',
          bgColor: '#D0EBFF',
          badge: 'Numbers'
        },
        {
          id: 'abc',
          title: 'ABC Wonder Cards',
          subtitle: 'Tap letters with phonics voice pronunciations!',
          emoji: '🔤',
          color: '#20C997',
          bgColor: '#C3FAE8',
          badge: 'Phonics'
        },
        {
          id: 'doodle',
          title: 'Magic Finger Doodles',
          subtitle: 'Rainbow colors and cute cartoon stickers!',
          emoji: '🎨',
          color: '#CC5DE8',
          bgColor: '#F3D9FA',
          badge: 'Creative'
        }
      ]
    } else if (activeAge <= 8) {
      return [
        {
          id: 'math-monster',
          title: 'Hungry Monster Math',
          subtitle: 'Feed fruits to the monster with fun addition & subtraction!',
          emoji: '👾',
          color: '#FF6B6B',
          bgColor: '#FFE3E3',
          badge: 'Math Quest'
        },
        {
          id: 'story-quest',
          title: 'Mystery Story Quest',
          subtitle: 'Find the missing word tile and read aloud the story!',
          emoji: '📖',
          color: '#CC5DE8',
          bgColor: '#F3D9FA',
          badge: 'Reading'
        },
        {
          id: 'memory',
          title: 'Cartoon Memory Match',
          subtitle: 'Flip and discover matching pairs of space & animals!',
          emoji: '🧠',
          color: '#339AF0',
          bgColor: '#D0EBFF',
          badge: 'Brain Game'
        },
        {
          id: 'doodle',
          title: 'Magic Art Studio',
          subtitle: 'Paint colorful posters, stickers & save drawings!',
          emoji: '🎨',
          color: '#FCC419',
          bgColor: '#FFF3BF',
          badge: 'Art Studio'
        }
      ]
    } else {
      return [
        {
          id: 'math-blitz',
          title: 'Speed Math Blitz!',
          subtitle: 'Fast multiplication and quick arithmetic challenge!',
          emoji: '⚡',
          color: '#FF6B6B',
          bgColor: '#FFE3E3',
          badge: 'Fast Math'
        },
        {
          id: 'science',
          title: 'Junior Science Odyssey',
          subtitle: 'Space mysteries, dinosaurs, volcanoes & brain trivia!',
          emoji: '🔭',
          color: '#339AF0',
          bgColor: '#D0EBFF',
          badge: 'Science'
        },
        {
          id: 'coder',
          title: 'Code-The-Bot Maze',
          subtitle: 'Program sequence blocks to guide Cosmo to the gem!',
          emoji: '🤖',
          color: '#20C997',
          bgColor: '#C3FAE8',
          badge: 'Coding'
        },
        {
          id: 'doodle',
          title: 'Creative Canvas Studio',
          subtitle: 'Design stickers, fine illustrations & export artwork!',
          emoji: '🎨',
          color: '#CC5DE8',
          bgColor: '#F3D9FA',
          badge: 'Digital Art'
        }
      ]
    }
  }

  const CORE_VOCAB_GAMES = [
    {
      id: 'word-matching',
      title: 'Word Matching',
      subtitle: 'Match fun words with their pictures and meanings!',
      emoji: '🧩',
      color: '#FF5A5F',
      bgColor: '#FFE3E3',
      badge: 'Core Game 1'
    },
    {
      id: 'spelling-challenge',
      title: 'Spelling Challenge',
      subtitle: 'Fill in missing letters with helpful voice hints!',
      emoji: '✏️',
      color: '#3A86FF',
      bgColor: '#D0EBFF',
      badge: 'Core Game 2'
    },
    {
      id: 'picture-quiz',
      title: 'Picture Quiz',
      subtitle: 'See the picture and choose the right word to win badges!',
      emoji: '🖼️',
      color: '#06D6A0',
      bgColor: '#C3FAE8',
      badge: 'Core Game 3'
    }
  ]

  const renderActiveGame = () => {
    switch (activeGameId) {
      case 'word-matching':
        return <WordMatchingGame onEarnStar={handleEarnStars} onSaved={syncFromUser} />
      case 'spelling-challenge':
        return <SpellingChallengeGame onEarnStar={handleEarnStars} onSaved={syncFromUser} />
      case 'picture-quiz':
        return <PictureQuizGame onEarnStar={handleEarnStars} onSaved={syncFromUser} />
      case 'safari':
        return <AnimalColorSafari onEarnStar={handleEarnStars} />
      case 'bubble':
        return <BubblePopGame onEarnStar={handleEarnStars} />
      case 'abc':
        return <AbcCards onEarnStar={handleEarnStars} />
      case 'math-monster':
        return <MonsterMath onEarnStar={handleEarnStars} />
      case 'story-quest':
        return <StoryQuest onEarnStar={handleEarnStars} />
      case 'memory':
        return <MemoryMatch onEarnStar={handleEarnStars} />
      case 'math-blitz':
        return <SpeedMathBlitz onEarnStar={handleEarnStars} />
      case 'science':
        return <ScienceTrivia onEarnStar={handleEarnStars} />
      case 'coder':
        return <RobotCoder onEarnStar={handleEarnStars} />
      case 'doodle':
      default:
        return <DoodleStudio onEarnStar={handleEarnStars} />
    }
  }

  const gamesList = getGamesForStage()

  return (
    <div className="kids-dashboard-wrapper">
      {/* Top Header Navigation */}
      <header className="kids-nav-header">
        <div className="nav-container-inner">
          {/* Logo & Child Info */}
          <div className="nav-profile-group">
            <div className="nav-avatar-bubble" style={{ borderColor: activeMascot.color }}>
              <CartoonMascotSvg mascotId={activeMascot.id} size={42} animate={false} />
            </div>
            <div>
              <div className="nav-kid-greeting">
                <span className="greeting-name">Hi, {profile?.name || 'Explorer'}!</span>
                <span className="mascot-badge-pill" style={{ background: activeMascot.bgColor, color: activeMascot.color }}>
                  {activeMascot.badge} {activeMascot.name.split(' ')[0]}
                </span>
              </div>
            </div>
          </div>

          {/* Age-Stage Switcher (Quick Toggle) */}
          <div className="nav-stage-selector">
            {AGE_STAGES.map((st) => {
              const isSelected = currentStage.key === st.key
              return (
                <button
                  key={st.key}
                  type="button"
                  onClick={() => handleStageSelect(st.key)}
                  className={`stage-switch-btn ${isSelected ? 'stage-switch-active' : ''}`}
                  style={{
                    backgroundColor: isSelected ? st.tagColor : '#FFFFFF',
                    color: isSelected ? '#FFFFFF' : '#232946'
                  }}
                >
                  <span className="stage-switch-icon">{st.icon}</span>
                  <span className="stage-switch-title">{st.title.split(' ')[0]}</span>
                </button>
              )
            })}
          </div>

          {/* Controls: Stars, Streak, Trophies, Parents */}
          <div className="nav-stats-actions">
            {/* Star Bank */}
            <button
              type="button"
              onClick={() => { sounds.playStarChime(); setShowTrophies(true); }}
              className="stat-pill star-stat-pill"
              title="Click to view Trophies!"
            >
              <span className="star-glow" style={{ fontSize: '1.25rem' }}>⭐</span>
              <span className="stat-value">{stars}</span>
            </button>

            {/* Streak */}
            <div className="stat-pill streak-stat-pill" title="Daily Streak">
              <span style={{ fontSize: '1.1rem' }}>🔥</span>
              <span className="stat-value">{streak}d</span>
            </div>

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={handleToggleSound}
              className="tool-circle-btn"
              title={soundEnabled ? 'Mute Sounds' : 'Turn on Sounds'}
            >
              {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} color="#C92A2A" />}
            </button>

            {/* Trophies Button */}
            <button
              type="button"
              onClick={() => { sounds.playStarChime(); setShowTrophies(true); }}
              className="tool-circle-btn trophy-btn"
              title="Trophy Hall"
            >
              <Trophy size={20} color="#E67700" />
            </button>

            {/* 350 Adventure Words Button */}
            {onOpenWordBank && (
              <button
                type="button"
                onClick={() => { sounds.playPop(); onOpenWordBank(); }}
                className="btn-bubble btn-bubble-yellow btn-kids-words-btn"
                title="Explore all 350 Adventure Words!"
                style={{ padding: '0.45rem 0.9rem', fontSize: '0.85rem' }}
              >
                <span>🦁 350 Words</span>
              </button>
            )}

            {/* Parent Zone Button */}
            <button
              type="button"
              onClick={() => { sounds.playClick(); setShowParentZone(true); }}
              className="tool-circle-btn parent-btn"
              title="Parent Zone (Settings & Learning Info)"
            >
              <Shield size={20} color="#3A86FF" />
            </button>

            {/* Return to VocabBridge Landing Page */}
            {onReturnToLanding && (
              <button
                type="button"
                onClick={onReturnToLanding}
                className="tool-circle-btn home-landing-btn"
                title="Return to VocabBridge Landing Page"
                style={{ background: '#EEF2FF', borderColor: '#6366F1' }}
              >
                <span style={{ fontSize: '1.15rem' }}>🏠</span>
              </button>
            )}

            {/* Exit / Sign Out Button */}
            <button
              type="button"
              onClick={() => { sounds.playClick(); setShowExitConfirm(true); }}
              className="tool-circle-btn exit-kid-btn"
              title="Sign Out / Exit Kids Mode"
            >
              <LogOut size={18} color="#FA5252" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="dashboard-main-content">
        {/* If a game is active, show the Game Play Arena */}
        {activeGameId ? (
          <div className="game-arena-container">
            <div className="arena-top-bar">
              <button type="button" onClick={closeGame} className="btn-bubble btn-bubble-white btn-back-dashboard">
                <ArrowLeft size={20} />
                <span>Back to All Games</span>
              </button>
              <div className="arena-title-info">
                <span className="arena-stage-tag" style={{ background: currentStage.tagColor, color: '#FFF' }}>
                  {currentStage.icon} {currentStage.title}
                </span>
              </div>
              <div className="arena-stars-count">
                <span>Earned: <strong>{stars} ⭐</strong></span>
              </div>
            </div>

            <div className="cartoon-card game-arena-box">
              {renderActiveGame()}
            </div>
          </div>
        ) : (
          /* Default Dashboard View */
          <div className="dashboard-hub">
            {/* Mascot Greeting Banner */}
            <section className="mascot-hero-card" style={{ borderColor: activeMascot.borderColor, background: activeMascot.bgColor }}>
              <div className="mascot-left-column">
                <div onClick={handleHighFive} className="mascot-clickable-wrap" title="Tap mascot to give a High Five!">
                  <CartoonMascotSvg mascotId={activeMascot.id} size={110} animate={true} />
                </div>
              </div>

              <div className="mascot-bubble-column">
                <div className="speech-bubble mascot-hero-bubble">
                  <h2 className="mascot-bubble-text">
                    "{mascotQuote}"
                  </h2>
                </div>

                <div className="mascot-cta-row">
                  <button
                    type="button"
                    onClick={() => sounds.speakText(mascotQuote)}
                    className="btn-bubble btn-bubble-white btn-hero-voice"
                  >
                    <Volume2 size={18} /> Read to Me
                  </button>
                  <button
                    type="button"
                    onClick={handleHighFive}
                    className="btn-bubble btn-bubble-yellow btn-high-five"
                  >
                    <span>Give High Five! ✋</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Kids Mode Feature Navigation Tabs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', margin: '1rem 0 1.25rem' }}>
              {[
                { id: 'games', label: '🎮 Games & Adventures' },
                { id: 'daily', label: '📖 Daily Word & Quiz' },
                { id: 'revision', label: '🔁 Smart Revision' },
                { id: 'progress', label: '📊 My Progress & Stars' }
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => { sounds.playPop(); setActiveTab(t.id) }}
                  className={`btn-bubble ${activeTab === t.id ? 'btn-bubble-yellow' : 'btn-bubble-white'}`}
                  style={{ padding: '0.6rem 1.15rem', fontSize: '0.92rem' }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {activeTab === 'daily' && (
              <div style={{ marginBottom: '2rem' }}>
                <LearnPracticeTestFlow persona="kid" onProgressUpdated={syncFromUser} />
              </div>
            )}

            {activeTab === 'revision' && (
              <div style={{ marginBottom: '2rem' }}>
                <SmartRevisionPanel persona="kid" onProgressUpdated={syncFromUser} />
              </div>
            )}

            {activeTab === 'progress' && (
              <div style={{ marginBottom: '2rem' }}>
                <ProgressIntelligencePanel
                  persona="kid"
                  refreshKey={progressKey}
                  onOpenRevision={() => setActiveTab('revision')}
                />
              </div>
            )}

            {activeTab === 'games' && (
              <>
                {/* Core 3 Playable Vocabulary Games */}
                <div className="stage-banner-row">
                  <div className="stage-banner-left">
                    <span className="stage-badge-large" style={{ background: '#FF5A5F' }}>
                      🌟 Core Vocabulary Games
                    </span>
                    <p className="stage-banner-sub">
                      Play Word Matching, Spelling Challenge & Picture Quiz — every score saves automatically!
                    </p>
                  </div>
                </div>

                <div className="activities-grid" style={{ marginBottom: '1.75rem' }}>
                  {CORE_VOCAB_GAMES.map((game) => (
                    <div
                      key={game.id}
                      onClick={() => launchGame(game.id)}
                      className="cartoon-card activity-card"
                      style={{ borderColor: '#232946' }}
                    >
                      <div className="activity-card-top" style={{ background: game.bgColor }}>
                        <span className="activity-badge-pill" style={{ background: game.color, color: '#FFF' }}>
                          {game.badge}
                        </span>
                        <span className="activity-emoji-hero mascot-bob">{game.emoji}</span>
                      </div>
                      <div className="activity-card-body">
                        <h3 className="activity-title">{game.title}</h3>
                        <p className="activity-desc">{game.subtitle}</p>
                        <div className="activity-card-footer">
                          <button type="button" className="btn-bubble btn-bubble-yellow btn-play-activity">
                            <Play size={18} fill="#232946" />
                            <span>Play Now!</span>
                          </button>
                          <span className="star-reward-tag">+5 ⭐</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Stage Info & Easy Age Indicator */}
                <div className="stage-banner-row">
                  <div className="stage-banner-left">
                    <span className="stage-badge-large" style={{ background: currentStage.tagColor }}>
                      {currentStage.icon} {currentStage.title}
                    </span>
                    <p className="stage-banner-sub">
                      Games & challenges tailored specifically for your age! You can change ages anytime above.
                    </p>
                  </div>

                  <div className="stage-banner-right">
                    <span className="curated-note">✨ {gamesList.length} Bonus Activities</span>
                  </div>
                </div>

                {/* Activities Grid */}
                <div className="activities-grid">
                  {gamesList.map((game) => (
                    <div
                      key={game.id}
                      onClick={() => launchGame(game.id)}
                      className="cartoon-card activity-card"
                      style={{ borderColor: '#232946' }}
                    >
                      <div className="activity-card-top" style={{ background: game.bgColor }}>
                        <span className="activity-badge-pill" style={{ background: game.color, color: '#FFF' }}>
                          {game.badge}
                        </span>
                        <span className="activity-emoji-hero mascot-bob">{game.emoji}</span>
                      </div>

                      <div className="activity-card-body">
                        <h3 className="activity-title">{game.title}</h3>
                        <p className="activity-desc">{game.subtitle}</p>

                        <div className="activity-card-footer">
                          <button type="button" className="btn-bubble btn-bubble-yellow btn-play-activity">
                            <Play size={18} fill="#232946" />
                            <span>Play Now!</span>
                          </button>
                          <span className="star-reward-tag">+3 ⭐</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* Extra Fun Card: Trophy Room Quick Access */}
            <div className="extra-rewards-banner cartoon-card" onClick={() => setShowTrophies(true)}>
              <div className="rewards-banner-left">
                <span className="star-glow" style={{ fontSize: '3rem' }}>🏆</span>
                <div>
                  <h3 className="rewards-banner-title">Check Your Trophy Collection!</h3>
                  <p className="rewards-banner-desc">You have earned {stars} Stars! Unlock more magical badges as you learn.</p>
                </div>
              </div>
              <button type="button" className="btn-bubble btn-bubble-purple">
                View Badges ⭐
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Trophies Modal */}
      {showTrophies && (
        <TrophyModal stars={stars} onClose={() => setShowTrophies(false)} />
      )}

      {/* Parent Zone Modal */}
      {showParentZone && (
        <ParentZoneModal
          profile={{ ...profile, stars, age: activeAge }}
          onClose={() => setShowParentZone(false)}
          onResetProfile={onLogout}
          onReturnToLanding={onReturnToLanding}
        />
      )}

      {/* Exit Kids Mode Confirmation Dialog */}
      {showExitConfirm && (
        <div className="modal-backdrop" onClick={() => setShowExitConfirm(false)}>
          <div className="modal-content-box cartoon-card exit-dialog-box" onClick={(e) => e.stopPropagation()}>
            <div className="exit-dialog-icon">🚀</div>
            <h3 className="exit-dialog-title">Leaving So Soon, {profile?.name || 'Explorer'}?</h3>
            <p className="exit-dialog-sub">
              Your <strong>{stars} Stars ⭐</strong> and <strong>{streak}-Day Streak 🔥</strong> are safely saved!
            </p>
            <div className="exit-dialog-actions">
              <button
                type="button"
                onClick={() => { sounds.playPop(); setShowExitConfirm(false); }}
                className="btn-bubble btn-bubble-yellow"
              >
                <span>Keep Playing! 🎮</span>
              </button>

              {onReturnToLanding && (
                <button
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setShowExitConfirm(false);
                    onReturnToLanding();
                  }}
                  className="btn-bubble btn-bubble-blue"
                  title="Return to VocabBridge Landing Page"
                >
                  <span>🏠 Landing Page</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setShowExitConfirm(false);
                  if (onLogout) onLogout();
                }}
                className="btn-bubble btn-bubble-coral"
              >
                <LogOut size={18} />
                <span>Exit & Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .exit-kid-btn {
          background: #FFF5F5;
          border-color: #FA5252;
        }
        .exit-kid-btn:hover {
          background: #FFE3E3;
          transform: translateY(-2px);
        }
        .exit-dialog-box {
          max-width: 440px;
          text-align: center;
          padding: 32px 24px;
        }
        .exit-dialog-icon {
          font-size: 3.2rem;
          margin-bottom: 12px;
          animation: mascotBob 2s infinite ease-in-out;
        }
        .exit-dialog-title {
          font-family: var(--font-bubble);
          font-size: 1.55rem;
          font-weight: 800;
          color: #232946;
          margin-bottom: 8px;
        }
        .exit-dialog-sub {
          font-size: 0.98rem;
          color: #4A5568;
          margin-bottom: 24px;
        }
        .exit-dialog-actions {
          display: flex;
          justify-content: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        .kids-dashboard-wrapper {
          min-height: 100vh;
          position: relative;
          z-index: 1;
        }

        .kids-nav-header {
          background: #FFFFFF;
          border-bottom: 3.5px solid #232946;
          box-shadow: 0 4px 12px rgba(35, 41, 70, 0.06);
          position: sticky;
          top: 0;
          z-index: 50;
          padding: 10px 16px;
        }

        .nav-container-inner {
          max-width: 1100px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 12px;
        }

        .nav-profile-group {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .nav-avatar-bubble {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          border: 3px solid;
          background: #F8FAFC;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 3px 0 #232946;
          cursor: pointer;
        }

        .nav-kid-greeting {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .greeting-name {
          font-family: var(--font-bubble);
          font-size: 1.25rem;
          font-weight: 800;
          color: #232946;
          line-height: 1.1;
        }

        .mascot-badge-pill {
          display: inline-block;
          font-family: var(--font-bubble);
          font-size: 0.78rem;
          font-weight: 700;
          padding: 1px 8px;
          border-radius: var(--radius-pill);
          border: 1.5px solid #232946;
          width: fit-content;
        }

        /* Age stage switcher */
        .nav-stage-selector {
          display: flex;
          background: #F1F3F5;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 4px;
          gap: 4px;
        }

        @media (max-width: 768px) {
          .nav-stage-selector {
            order: 3;
            width: 100%;
            justify-content: center;
          }
        }

        .stage-switch-btn {
          border: 2px solid transparent;
          border-radius: var(--radius-pill);
          padding: 6px 14px;
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: var(--font-bubble);
          font-size: 0.88rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .stage-switch-active {
          border-color: #232946;
          box-shadow: 0 2px 0 #232946;
        }

        .stage-switch-icon {
          font-size: 1.1rem;
        }

        /* Stats & actions */
        .nav-stats-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .stat-pill {
          display: flex;
          align-items: center;
          gap: 6px;
          border: 2.5px solid #232946;
          border-radius: var(--radius-pill);
          padding: 6px 14px;
          font-family: var(--font-bubble);
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 3px 0 #232946;
          transition: transform 0.1s;
        }
        .stat-pill:hover {
          transform: translateY(-2px);
        }

        .star-stat-pill {
          background: #FFF9DB;
          color: #E67700;
        }

        .streak-stat-pill {
          background: #FFE3E3;
          color: #C92A2A;
          cursor: default;
        }

        .stat-value {
          font-size: 1.1rem;
        }

        .tool-circle-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          border: 2.5px solid #232946;
          background: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 3px 0 #232946;
          transition: transform 0.1s;
        }
        .tool-circle-btn:hover {
          transform: translateY(-2px);
        }

        .trophy-btn { background: #FFF3BF; }
        .parent-btn { background: #EBF3FF; }

        /* Dashboard Main Hub */
        .dashboard-main-content {
          max-width: 1040px;
          margin: 0 auto;
          padding: 24px 16px 60px 16px;
        }

        .mascot-hero-card {
          border: 3.5px solid #232946;
          border-radius: var(--radius-lg);
          padding: 24px 30px;
          display: flex;
          align-items: center;
          gap: 24px;
          margin-bottom: 28px;
          box-shadow: 0 8px 0 #232946;
        }

        @media (max-width: 650px) {
          .mascot-hero-card {
            flex-direction: column;
            text-align: center;
            padding: 20px 16px;
          }
        }

        .mascot-clickable-wrap {
          cursor: pointer;
          transition: transform 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .mascot-clickable-wrap:hover {
          transform: scale(1.08);
        }

        .mascot-bubble-column {
          flex: 1;
        }

        .mascot-hero-bubble {
          margin-bottom: 14px;
        }

        .mascot-bubble-text {
          font-size: 1.35rem;
          font-weight: 700;
          color: #232946;
          line-height: 1.4;
        }

        .mascot-cta-row {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }

        @media (max-width: 650px) {
          .mascot-cta-row {
            justify-content: center;
          }
        }

        .btn-hero-voice {
          padding: 10px 18px;
          font-size: 0.95rem;
        }

        .btn-high-five {
          padding: 10px 22px;
          font-size: 0.95rem;
        }

        /* Stage Banner Row */
        .stage-banner-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .stage-badge-large {
          display: inline-block;
          font-family: var(--font-bubble);
          font-size: 1.1rem;
          font-weight: 800;
          color: #FFF;
          padding: 6px 18px;
          border-radius: var(--radius-pill);
          border: 2px solid #232946;
          margin-bottom: 6px;
          box-shadow: 0 3px 0 #232946;
        }

        .stage-banner-sub {
          font-size: 0.95rem;
          color: var(--text-medium);
          font-weight: 600;
        }

        .curated-note {
          background: #FFFFFF;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 6px 14px;
          font-family: var(--font-bubble);
          font-size: 0.85rem;
          font-weight: 700;
          color: #232946;
        }

        /* Activities Grid */
        .activities-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        .activity-card {
          cursor: pointer;
          display: flex;
          flex-direction: column;
        }

        .activity-card-top {
          padding: 28px 16px;
          text-align: center;
          position: relative;
          border-bottom: 3px solid #232946;
        }

        .activity-badge-pill {
          position: absolute;
          top: 12px;
          right: 12px;
          font-family: var(--font-bubble);
          font-size: 0.75rem;
          font-weight: 700;
          padding: 2px 10px;
          border-radius: var(--radius-pill);
          border: 1.5px solid #232946;
        }

        .activity-emoji-hero {
          font-size: 4rem;
          line-height: 1;
          display: inline-block;
        }

        .activity-card-body {
          padding: 20px;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          background: #FFFFFF;
        }

        .activity-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: #232946;
          margin-bottom: 6px;
        }

        .activity-desc {
          font-size: 0.88rem;
          color: var(--text-medium);
          font-weight: 500;
          line-height: 1.4;
          margin-bottom: 18px;
        }

        .activity-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .btn-play-activity {
          padding: 10px 18px;
          font-size: 0.95rem;
        }

        .star-reward-tag {
          font-family: var(--font-bubble);
          font-weight: 800;
          font-size: 0.95rem;
          color: #E67700;
        }

        /* Extra rewards banner */
        .extra-rewards-banner {
          background: #FFFFFF;
          padding: 22px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          cursor: pointer;
        }

        @media (max-width: 600px) {
          .extra-rewards-banner {
            flex-direction: column;
            text-align: center;
          }
        }

        .rewards-banner-left {
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .rewards-banner-title {
          font-size: 1.35rem;
          font-weight: 800;
          color: #232946;
        }

        .rewards-banner-desc {
          font-size: 0.92rem;
          color: var(--text-medium);
          font-weight: 600;
        }

        /* Game Arena View */
        .game-arena-container {
          animation: pageTabFade 0.25s ease-out;
        }

        .arena-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .btn-back-dashboard {
          padding: 10px 20px;
          font-size: 1rem;
        }

        .arena-stage-tag {
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.95rem;
          padding: 6px 16px;
          border-radius: var(--radius-pill);
          border: 2px solid #232946;
          box-shadow: 0 2px 0 #232946;
        }

        .arena-stars-count {
          font-family: var(--font-bubble);
          font-size: 1.1rem;
          background: #FFF9DB;
          border: 2px solid #FCC419;
          border-radius: var(--radius-pill);
          padding: 6px 14px;
        }

        .game-arena-box {
          padding: 24px;
        }
      `}</style>
    </div>
  )
}
