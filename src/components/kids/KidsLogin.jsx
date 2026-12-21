import React, { useState } from 'react'
import confetti from 'canvas-confetti'
import { MASCOTS, LEARNING_GOALS, getStageForAge } from '../../data/mascots'
import CartoonMascotSvg from './CartoonMascotSvg'
import { sounds } from '../../utils/soundEffects'
import backendApi from '../../services/backendApi'
import { Sparkles, Volume2, ArrowRight, Check, Heart, Star, Compass } from 'lucide-react'

export default function KidsLogin({ onLoginSuccess, onReturnToLanding }) {
  const [authMode, setAuthMode] = useState('signup') // 'signup' | 'signin'
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [age, setAge] = useState(6)
  const [selectedGoals, setSelectedGoals] = useState(['math', 'reading', 'art'])
  const [selectedMascotId, setSelectedMascotId] = useState('sparky')
  const [picturePin, setPicturePin] = useState(['⭐', '🚀', '🦁'])
  const [soundMuted, setSoundMuted] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [loading, setLoading] = useState(false)

  const activeMascot = MASCOTS.find((m) => m.id === selectedMascotId) || MASCOTS[0]
  const currentStage = getStageForAge(age)

  const toggleGoal = (goalId) => {
    sounds.playClick()
    setSelectedGoals((prev) => {
      if (prev.includes(goalId)) {
        if (prev.length === 1) return prev // keep at least one
        return prev.filter((id) => id !== goalId)
      } else {
        return [...prev, goalId]
      }
    })
  }

  const handleSelectMascot = (m) => {
    setSelectedMascotId(m.id)
    sounds.playPop()
    if (!soundMuted) {
      sounds.speakText(`Hi! I'm ${m.name}! Let's learn together!`)
    }
  }

  const handleAgeChange = (newAge) => {
    setAge(newAge)
    sounds.playClick()
  }

  const handleQuickDemo = async (demoType) => {
    sounds.playPop()
    setErrorMsg('')
    if (demoType === 'explorer') {
      // One-click real login with pre-seeded Leo Explorer account
      setLoading(true)
      try {
        const session = await backendApi.auth.login({
          email: 'leo@wonderkids.com',
          password: 'Password123!',
          persona: 'kid',
          rememberMe: true
        })
        sounds.playCheer()
        onLoginSuccess(session.user)
      } catch (err) {
        setErrorMsg(err.message || 'Demo login failed.')
      } finally {
        setLoading(false)
      }
      return
    }
    const rnd = Math.floor(100 + Math.random() * 900)
    setAuthMode('signup')
    if (demoType === 'toddler') {
      setName('Leo Cub')
      setEmail(`leo.cub.${rnd}@wonderkids.com`)
      setPassword('KidPass123!')
      setAge(4)
      setSelectedGoals(['animals', 'art', 'puzzles'])
      setSelectedMascotId('luna')
    } else {
      setName('Alex Star')
      setEmail(`alex.star.${rnd}@wonderkids.com`)
      setPassword('KidPass123!')
      setAge(10)
      setSelectedGoals(['science', 'puzzles', 'math'])
      setSelectedMascotId('cosmo')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')

    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail || !cleanEmail.includes('@')) {
      sounds.playBoing()
      setErrorMsg('Please enter a parent or kid email address! 📧')
      return
    }
    if (!password || password.length < 8) {
      sounds.playBoing()
      setErrorMsg('Password needs at least 8 characters with letters and numbers! 🔐')
      return
    }

    if (authMode === 'signup') {
      const cleanName = name.trim()
      if (!cleanName) {
        sounds.playBoing()
        setErrorMsg('Please tell us your name, little hero! 😊')
        return
      }
      const parsedAge = parseInt(age, 10)
      if (Number.isNaN(parsedAge) || parsedAge < 3 || parsedAge > 12) {
        sounds.playBoing()
        setErrorMsg('Kids Mode is for ages 3 to 12! Older learners can use Adults or Professionals Mode.')
        return
      }
    }

    setLoading(true)
    try {
      let session
      if (authMode === 'signin') {
        session = await backendApi.auth.login({
          email: cleanEmail,
          password,
          persona: 'kid',
          rememberMe: true
        })
      } else {
        session = await backendApi.auth.signup({
          name: name.trim(),
          email: cleanEmail,
          password,
          persona: 'kid',
          age: parseInt(age, 10),
          goals: selectedGoals,
          mascotId: selectedMascotId,
          picturePin
        })
      }

      sounds.playCheer()
      sounds.speakText(`Welcome ${session.user.name}! Let the learning adventure begin!`)
      try {
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } })
      } catch {}
      onLoginSuccess(session.user)
    } catch (err) {
      sounds.playBoing()
      setErrorMsg(err.message || 'Could not sign in. Please check your details.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-wrapper">
      {/* Floating cartoon decorative clouds */}
      <div className="cloud-floating" style={{ top: '8%', width: '140px', height: '50px', animationDuration: '38s' }}></div>
      <div className="cloud-floating" style={{ top: '22%', width: '180px', height: '60px', animationDuration: '48s', animationDelay: '-15s' }}></div>
      <div className="cloud-floating" style={{ top: '75%', width: '130px', height: '45px', animationDuration: '42s', animationDelay: '-8s' }}></div>

      <div className="login-container">
        {onReturnToLanding && (
          <div className="kids-login-top-bar" style={{ marginBottom: '1.25rem', textAlign: 'left' }}>
            <button
              type="button"
              onClick={onReturnToLanding}
              className="btn-bubble btn-bubble-white btn-back-landing-kid"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 18px',
                fontSize: '0.9rem',
                fontWeight: 800,
                cursor: 'pointer',
                borderRadius: '9999px',
                border: '2px solid #E2E8F0',
                background: '#FFFFFF',
                color: '#4F46E5',
                boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
              }}
            >
              <span>← 🏠 Back to VocabBridge Landing Page</span>
            </button>
          </div>
        )}

        {/* Header Branding */}
        <header className="login-header">
          <div className="brand-badge">
            <span className="star-glow" style={{ fontSize: '1.6rem' }}>⭐</span>
            <span className="brand-text">WonderKids Learning Gate</span>
            <span className="star-glow" style={{ fontSize: '1.6rem' }}>🚀</span>
          </div>
          <h1 className="login-title">
            Your Magical Learning <span className="highlight-text">Adventure!</span>
          </h1>
          <p className="login-subtitle">
            Sign in below to unlock colorful games, cartoon friends, and cool quests made specially for your age!
          </p>
        </header>

        {/* Demo Fast Pickers for testing easily */}
        <div className="quick-pick-bar">
          <span className="quick-label">⚡ Fast Fill Profiles:</span>
          <button type="button" onClick={() => handleQuickDemo('toddler')} className="quick-chip chip-toddler">
            🐣 Age 4 (Preschool)
          </button>
          <button type="button" onClick={() => handleQuickDemo('explorer')} className="quick-chip chip-explorer">
            🦊 Age 7 (Primary)
          </button>
          <button type="button" onClick={() => handleQuickDemo('master')} className="quick-chip chip-master">
            🚀 Age 10 (Master)
          </button>
        </div>

        <form onSubmit={handleSubmit} className="cartoon-card login-card-form">
          {/* Account Mode Toggle */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => { setAuthMode('signup'); setErrorMsg(''); }}
              className={`quick-chip ${authMode === 'signup' ? 'chip-explorer' : ''}`}
              style={{ padding: '10px 22px', fontSize: '0.95rem', fontWeight: 800 }}
            >
              ✨ Create Kid Account
            </button>
            <button
              type="button"
              onClick={() => { setAuthMode('signin'); setErrorMsg(''); }}
              className={`quick-chip ${authMode === 'signin' ? 'chip-master' : ''}`}
              style={{ padding: '10px 22px', fontSize: '0.95rem', fontWeight: 800 }}
            >
              🔑 I Already Have an Account
            </button>
          </div>

          {/* Section 1: Account & Child's Name */}
          <div className="form-step">
            <div className="step-label-row">
              <span className="step-badge step-badge-1">1</span>
              <div>
                <label className="step-title">{authMode === 'signup' ? 'What is your Super Name & Login?' : 'Sign In to Your Hero Account'}</label>
                <p className="step-desc">{authMode === 'signup' ? 'Your stars, badges & games will be safely saved!' : 'Enter your saved email and password to continue.'}</p>
              </div>
            </div>

            {authMode === 'signup' && (
              <div className="input-group-custom" style={{ marginBottom: '12px' }}>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value)
                    if (errorMsg) setErrorMsg('')
                  }}
                  placeholder="e.g. Leo, Mia, Captain Noah..."
                  className="cartoon-input"
                  maxLength={30}
                  required
                />
                <span className="input-emoji-float">✨</span>
              </div>
            )}

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', maxWidth: '640px' }}>
              <input
                type="email"
                value={email}
                onChange={(e) => { setEmail(e.target.value); if (errorMsg) setErrorMsg('') }}
                placeholder="Parent/Kid Email (e.g. leo@wonderkids.com)"
                className="cartoon-input"
                style={{ padding: '12px 16px', fontSize: '1rem' }}
                required
              />
              <input
                type="password"
                value={password}
                onChange={(e) => { setPassword(e.target.value); if (errorMsg) setErrorMsg('') }}
                placeholder="Password (8+ chars, letters & numbers)"
                className="cartoon-input"
                style={{ padding: '12px 16px', fontSize: '1rem' }}
                required
              />
            </div>

            <div className="picture-pin-section mt-3">
              <label className="picture-pin-label">
                🔐 Secret Magic Picture Key (Tap 3 badges):
              </label>
              <div className="picture-pin-chosen-row">
                {picturePin.map((emoji, i) => (
                  <span key={i} className="chosen-pin-badge">{emoji}</span>
                ))}
              </div>
              <div className="picture-pin-picker-grid">
                {['⭐', '🚀', '🦁', '🍦', '🎨', '🐶', '🌈', '🎸'].map((emoji) => {
                  const isPicked = picturePin.includes(emoji)
                  return (
                    <button
                      key={emoji}
                      type="button"
                      onClick={() => {
                        sounds.playPop()
                        setPicturePin((prev) => {
                          if (prev.includes(emoji)) {
                            if (prev.length === 1) return prev
                            return prev.filter(e => e !== emoji)
                          }
                          if (prev.length >= 3) {
                            return [prev[1], prev[2], emoji]
                          }
                          return [...prev, emoji]
                        })
                      }}
                      className={`btn-emoji-pin ${isPicked ? 'pin-active' : ''}`}
                    >
                      {emoji}
                    </button>
                  )
                })}
              </div>
            </div>

            {errorMsg && (
              <div className="error-toast">
                <span>⚠️ {errorMsg}</span>
              </div>
            )}
          </div>

          <div className="divider-wave"></div>

          {/* Section 2: Child's Age */}
          <div className="form-step">
            <div className="step-label-row">
              <span className="step-badge step-badge-2">2</span>
              <div>
                <label className="step-title">How old are you?</label>
                <p className="step-desc">We adapt the games and difficulty so it's super easy and fun for your age!</p>
              </div>
            </div>

            {/* Age Number Buttons */}
            <div className="age-buttons-grid">
              {[3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => {
                const isSelected = age === num
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => handleAgeChange(num)}
                    className={`age-btn ${isSelected ? 'age-btn-active' : ''}`}
                  >
                    {num}
                  </button>
                )
              })}
            </div>

            {/* Dynamic Stage Preview Banner */}
            <div className="stage-preview-card" style={{ borderColor: currentStage.tagColor, backgroundColor: currentStage.accentColor }}>
              <div className="stage-preview-header">
                <span className="stage-icon">{currentStage.icon}</span>
                <div>
                  <h4 style={{ color: currentStage.tagColor }}>{currentStage.title}</h4>
                  <p className="stage-sub">{currentStage.subtitle}</p>
                </div>
              </div>
              <div className="stage-features-pills">
                {currentStage.features.map((feat, idx) => (
                  <span key={idx} className="feature-pill">
                    ✓ {feat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="divider-wave"></div>

          {/* Section 3: Why this app? / Goals */}
          <div className="form-step">
            <div className="step-label-row">
              <span className="step-badge step-badge-3">3</span>
              <div>
                <label className="step-title">Why this app? What do you want to learn?</label>
                <p className="step-desc">Pick what excites you most today (you can choose multiple!)</p>
              </div>
            </div>

            <div className="goals-grid">
              {LEARNING_GOALS.map((goal) => {
                const isChecked = selectedGoals.includes(goal.id)
                return (
                  <div
                    key={goal.id}
                    onClick={() => toggleGoal(goal.id)}
                    className={`goal-card ${isChecked ? 'goal-card-selected' : ''}`}
                    style={{
                      borderColor: isChecked ? goal.color : '#E2E8F0',
                      backgroundColor: isChecked ? `${goal.color}15` : '#FFFFFF'
                    }}
                  >
                    <div className="goal-icon-wrap">
                      <span className="goal-emoji">{goal.emoji}</span>
                      {isChecked && (
                        <span className="goal-check" style={{ backgroundColor: goal.color }}>
                          <Check size={14} color="#FFF" strokeWidth={3} />
                        </span>
                      )}
                    </div>
                    <div className="goal-text">
                      <h4 className="goal-label">{goal.label}</h4>
                      <p className="goal-desc">{goal.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="divider-wave"></div>

          {/* Section 4: Mascot Buddy Selection */}
          <div className="form-step">
            <div className="step-label-row">
              <span className="step-badge step-badge-4">4</span>
              <div>
                <label className="step-title">Pick your Cartoon Learning Buddy!</label>
                <p className="step-desc">Your buddy will cheer you on, give you clues, and celebrate your wins!</p>
              </div>
            </div>

            <div className="mascots-selector-row">
              {MASCOTS.map((m) => {
                const isCurrent = m.id === selectedMascotId
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleSelectMascot(m)}
                    className={`mascot-pick-btn ${isCurrent ? 'mascot-pick-selected' : ''}`}
                    style={{
                      borderColor: isCurrent ? m.color : '#CBD5E1',
                      backgroundColor: isCurrent ? m.bgColor : '#FFFFFF'
                    }}
                  >
                    <div className="mascot-pick-avatar">
                      <CartoonMascotSvg mascotId={m.id} size={54} animate={isCurrent} />
                    </div>
                    <span className="mascot-pick-name">{m.name.split(' ')[0]}</span>
                  </button>
                )
              })}
            </div>

            {/* Mascot Greeting Preview */}
            <div className="mascot-active-dialogue" style={{ backgroundColor: activeMascot.bgColor, borderColor: activeMascot.borderColor }}>
              <div className="mascot-dialogue-left">
                <CartoonMascotSvg mascotId={activeMascot.id} size={70} animate={true} />
              </div>
              <div className="mascot-dialogue-right">
                <div className="speech-bubble">
                  <p className="mascot-speech-text">
                    "{activeMascot.greeting}"
                  </p>
                </div>
                <div className="mascot-dialogue-actions">
                  <button
                    type="button"
                    onClick={() => {
                      sounds.speakText(activeMascot.greeting)
                    }}
                    className="btn-voice-listen"
                  >
                    <Volume2 size={16} /> Listen to Buddy
                  </button>
                  <span className="mascot-trait-tag">{activeMascot.personality}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="form-submit-container">
            <button type="submit" className="btn-bubble btn-bubble-yellow submit-cta">
              <span>Start My Learning Adventure!</span>
              <ArrowRight size={24} strokeWidth={3} />
            </button>
            <p className="free-safe-note">
              🛡️ 100% Safe for Kids • No ads • Interactive Fun Learning
            </p>
          </div>
        </form>
      </div>

      <style>{`
        .login-wrapper {
          min-height: 100vh;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 16px;
          z-index: 1;
        }

        .login-container {
          width: 100%;
          max-width: 820px;
          margin: 0 auto;
        }

        .login-header {
          text-align: center;
          margin-bottom: 24px;
        }

        .brand-badge {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #FFFFFF;
          border: 3px solid #232946;
          border-radius: var(--radius-pill);
          padding: 8px 24px;
          box-shadow: 0 4px 0 #232946;
          margin-bottom: 14px;
        }

        .brand-text {
          font-family: var(--font-bubble);
          font-size: 1.1rem;
          font-weight: 700;
          color: #232946;
        }

        .login-title {
          font-size: clamp(2rem, 4vw, 2.8rem);
          font-weight: 800;
          color: #232946;
          line-height: 1.2;
          margin-bottom: 8px;
        }

        .highlight-text {
          color: var(--c-coral);
          text-shadow: 2px 2px 0 #FFA8A8;
        }

        .login-subtitle {
          font-size: 1.05rem;
          color: var(--text-medium);
          max-width: 580px;
          margin: 0 auto;
          font-weight: 600;
        }

        .quick-pick-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 20px;
        }

        .quick-label {
          font-family: var(--font-bubble);
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-dark);
        }

        .quick-chip {
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 6px 14px;
          font-family: var(--font-bubble);
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: transform 0.15s;
          background: #FFFFFF;
        }
        .quick-chip:hover {
          transform: translateY(-2px);
        }
        .chip-toddler { background: #FFE3E3; color: #C92A2A; }
        .chip-explorer { background: #D0EBFF; color: #1864AB; }
        .chip-master { background: #C3FAE8; color: #087F5B; }

        .login-card-form {
          padding: 36px 32px;
          background: #FFFFFF;
        }

        @media (max-width: 600px) {
          .login-card-form {
            padding: 24px 18px;
          }
        }

        .form-step {
          margin-bottom: 28px;
        }

        .step-label-row {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          margin-bottom: 16px;
        }

        .step-badge {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 3px solid #232946;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-bubble);
          font-size: 1.2rem;
          font-weight: 800;
          color: #FFFFFF;
          flex-shrink: 0;
          box-shadow: 0 3px 0 #232946;
        }
        .step-badge-1 { background: var(--c-coral); }
        .step-badge-2 { background: var(--c-blue); }
        .step-badge-3 { background: var(--c-yellow); color: #232946; }
        .step-badge-4 { background: var(--c-purple); }

        .step-title {
          font-family: var(--font-bubble);
          font-size: 1.3rem;
          font-weight: 700;
          color: #232946;
          display: block;
        }

        .step-desc {
          font-size: 0.92rem;
          color: var(--text-medium);
          font-weight: 500;
        }

        .input-group-custom {
          position: relative;
          max-width: 480px;
        }

        .cartoon-input {
          width: 100%;
          padding: 16px 48px 16px 20px;
          font-family: var(--font-bubble);
          font-size: 1.25rem;
          font-weight: 600;
          color: #232946;
          background: #F8FAFC;
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          outline: none;
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);
          transition: border-color 0.2s, background-color 0.2s;
        }
        .cartoon-input:focus {
          background: #FFFFFF;
          border-color: var(--c-blue);
          box-shadow: 0 0 0 4px rgba(58, 134, 255, 0.2);
        }

        .input-emoji-float {
          position: absolute;
          right: 18px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 1.4rem;
        }

        .error-toast {
          margin-top: 10px;
          padding: 10px 16px;
          background: #FFE3E3;
          border: 2px solid #FF6B6B;
          border-radius: var(--radius-sm);
          color: #C92A2A;
          font-weight: 700;
          font-size: 0.95rem;
        }

        .divider-wave {
          height: 2px;
          background: repeating-linear-gradient(90deg, #E2E8F0, #E2E8F0 10px, transparent 10px, transparent 20px);
          margin: 28px 0;
        }

        /* Age Selector */
        .age-buttons-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(52px, 1fr));
          gap: 8px;
          margin-bottom: 16px;
        }

        .age-btn {
          height: 52px;
          border: 3px solid #232946;
          border-radius: var(--radius-sm);
          background: #FFFFFF;
          font-family: var(--font-bubble);
          font-size: 1.3rem;
          font-weight: 800;
          color: #232946;
          cursor: pointer;
          box-shadow: 0 4px 0 #232946;
          transition: all 0.15s ease;
        }
        .age-btn:hover {
          transform: translateY(-2px);
          background: #F1F3F5;
        }
        .age-btn:active {
          transform: translateY(2px);
          box-shadow: 0 1px 0 #232946;
        }
        .age-btn-active {
          background: var(--c-yellow) !important;
          color: #232946;
          transform: translateY(-2px);
          box-shadow: 0 6px 0 #232946;
        }

        .stage-preview-card {
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 16px;
          box-shadow: 0 4px 0 #232946;
        }

        .stage-preview-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 10px;
        }

        .stage-icon {
          font-size: 2rem;
        }

        .stage-sub {
          font-size: 0.9rem;
          color: var(--text-medium);
          font-weight: 600;
        }

        .stage-features-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .feature-pill {
          background: #FFFFFF;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 4px 12px;
          font-size: 0.85rem;
          font-weight: 700;
          color: #232946;
        }

        /* Goals Grid */
        .goals-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 14px;
        }

        .goal-card {
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 14px;
          cursor: pointer;
          box-shadow: 0 4px 0 #232946;
          transition: transform 0.15s, box-shadow 0.15s;
          display: flex;
          gap: 12px;
          align-items: center;
          user-select: none;
        }
        .goal-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 0 #232946;
        }
        .goal-card-selected {
          box-shadow: 0 6px 0 #232946;
        }

        .goal-icon-wrap {
          position: relative;
          width: 44px;
          height: 44px;
          background: #FFFFFF;
          border: 2px solid #232946;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .goal-emoji {
          font-size: 1.5rem;
        }

        .goal-check {
          position: absolute;
          top: -6px;
          right: -6px;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          border: 2px solid #232946;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .goal-label {
          font-family: var(--font-bubble);
          font-size: 1.05rem;
          font-weight: 700;
          color: #232946;
        }

        .goal-desc {
          font-size: 0.8rem;
          color: var(--text-medium);
          line-height: 1.2;
          font-weight: 500;
        }

        /* Mascot Selector */
        .mascots-selector-row {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          margin-bottom: 18px;
        }

        .mascot-pick-btn {
          flex: 1;
          min-width: 90px;
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 10px 8px;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          box-shadow: 0 4px 0 #232946;
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .mascot-pick-btn:hover {
          transform: translateY(-3px);
        }
        .mascot-pick-selected {
          transform: translateY(-4px);
          box-shadow: 0 8px 0 #232946;
        }

        .mascot-pick-avatar {
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .mascot-pick-name {
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.95rem;
          color: #232946;
        }

        .mascot-active-dialogue {
          border: 3px solid #232946;
          border-radius: var(--radius-md);
          padding: 16px 20px;
          display: flex;
          align-items: center;
          gap: 20px;
          box-shadow: 0 4px 0 #232946;
        }

        @media (max-width: 580px) {
          .mascot-active-dialogue {
            flex-direction: column;
            text-align: center;
          }
        }

        .mascot-speech-text {
          font-size: 1.05rem;
          font-weight: 600;
        }

        .mascot-dialogue-actions {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 12px;
          flex-wrap: wrap;
        }

        .btn-voice-listen {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #FFFFFF;
          border: 2px solid #232946;
          border-radius: var(--radius-pill);
          padding: 6px 14px;
          font-family: var(--font-bubble);
          font-weight: 700;
          font-size: 0.88rem;
          color: #232946;
          cursor: pointer;
          box-shadow: 0 2px 0 #232946;
          transition: transform 0.1s;
        }
        .btn-voice-listen:hover {
          transform: translateY(-1px);
        }

        .mascot-trait-tag {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-medium);
        }

        /* Submit */
        .form-submit-container {
          text-align: center;
          margin-top: 32px;
        }

        .submit-cta {
          width: 100%;
          max-width: 440px;
          padding: 18px 36px;
          font-size: 1.35rem;
          margin-bottom: 12px;
        }

        .free-safe-note {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-medium);
        }

        /* Picture PIN Styles */
        .picture-pin-section {
          background: #FFF8E1;
          border: 2px dashed #FFC000;
          border-radius: var(--radius-md);
          padding: 14px;
        }

        .picture-pin-label {
          font-family: var(--font-bubble);
          font-size: 0.95rem;
          font-weight: 700;
          color: #232946;
          display: block;
          margin-bottom: 8px;
        }

        .picture-pin-chosen-row {
          display: flex;
          gap: 8px;
          margin-bottom: 10px;
        }

        .chosen-pin-badge {
          font-size: 1.5rem;
          background: #FFFFFF;
          border: 2px solid #232946;
          border-radius: 12px;
          padding: 4px 10px;
          box-shadow: 0 3px 0 #232946;
        }

        .picture-pin-picker-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }

        .btn-emoji-pin {
          font-size: 1.35rem;
          background: #FFFFFF;
          border: 2px solid #CBD5E1;
          border-radius: 10px;
          padding: 6px 12px;
          cursor: pointer;
          transition: all 0.15s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .btn-emoji-pin:hover {
          transform: scale(1.15) rotate(3deg);
          border-color: #232946;
        }

        .btn-emoji-pin.pin-active {
          border-color: #FF5A5F;
          background: #FFEAEB;
          box-shadow: 0 3px 0 #D6393E;
          transform: translateY(-2px);
        }
      `}</style>
    </div>
  )
}
