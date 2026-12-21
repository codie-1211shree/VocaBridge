import React, { useState } from 'react'
import {
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  HelpCircle,
  BookOpen,
  Compass,
  Check,
  X,
  ArrowLeft
} from 'lucide-react'

import backendApi from '../../services/backendApi'

export default function NormalLogin({ onLoginSuccess, onReturnToLanding }) {
  const [mode, setMode] = useState('signin') // 'signin' | 'signup'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [age, setAge] = useState(24)
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [learningGoal, setLearningGoal] = useState('daily')
  const [errorMsg, setErrorMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const [showForgotModal, setShowForgotModal] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotSent, setForgotSent] = useState(false)

  // Password strength calculation
  const calculateStrength = (pass) => {
    let score = 0
    if (pass.length >= 8) score++
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score++
    if (/[0-9]/.test(pass)) score++
    if (/[^A-Za-z0-9]/.test(pass)) score++
    return score
  }

  const passStrength = calculateStrength(password)
  const getStrengthText = () => {
    if (!password) return { label: 'Empty', color: '#94A3B8', width: '0%' }
    if (passStrength <= 1) return { label: 'Weak', color: '#EF4444', width: '25%' }
    if (passStrength === 2) return { label: 'Fair', color: '#F59E0B', width: '50%' }
    if (passStrength === 3) return { label: 'Good', color: '#3B82F6', width: '75%' }
    return { label: 'Strong & Secure', color: '#10B981', width: '100%' }
  }

  const handleQuickDemo = (userType) => {
    setErrorMsg('')
    if (userType === 'emma') {
      setMode('signin')
      setEmail('emma.watson@gmail.com')
      setPassword('Password123!')
      setName('Emma Watson')
      setLearningGoal('daily')
    } else {
      setMode('signup')
      setEmail(`learner.${Math.floor(100 + Math.random() * 900)}@university.edu`)
      setPassword('MasterWord2026!')
      setName('Marcus Vance')
      setLearningGoal('exam')
    }
  }

  const handleSocialLogin = async (provider) => {
    setLoading(true)
    setErrorMsg('')
    try {
      const session = await backendApi.auth.login({
        email: 'emma.watson@gmail.com',
        password: 'Password123!',
        persona: 'normal',
        rememberMe: true
      })
      onLoginSuccess(session.user)
    } catch (err) {
      setErrorMsg(err.message || `${provider} sign-in failed.`)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.')
      return
    }

    if (password.length < 8) {
      setErrorMsg('Password must be at least 8 characters with letters and numbers.')
      return
    }

    if (mode === 'signup') {
      if (!name.trim()) {
        setErrorMsg('Please enter your name.')
        return
      }
      if (Number(age) < 13) {
        setErrorMsg('Learners under 13 should create an account in Kids Mode.')
        return
      }
    }

    setLoading(true)
    try {
      let session
      if (mode === 'signup') {
        session = await backendApi.auth.signup({
          name: name.trim(),
          email: email.trim(),
          password,
          persona: 'normal',
          age: Number(age),
          learningGoal
        })
      } else {
        session = await backendApi.auth.login({
          email: email.trim(),
          password,
          persona: 'normal',
          rememberMe
        })
      }
      onLoginSuccess(session.user)
    } catch (err) {
      setErrorMsg(err.message || 'Authentication failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleForgotSubmit = (e) => {
    e.preventDefault()
    if (!forgotEmail || !forgotEmail.includes('@')) return
    setForgotSent(true)
  }

  return (
    <div className="normal-login-wrapper">
      {/* Soft Ambient Radial Background Gradients */}
      <div className="normal-ambient-gradient glow-indigo"></div>
      <div className="normal-ambient-gradient glow-violet"></div>

      <div className="normal-container">
        {onReturnToLanding && (
          <div className="login-top-nav-bar" style={{ marginBottom: '1.25rem', textAlign: 'left' }}>
            <button
              type="button"
              onClick={onReturnToLanding}
              className="btn-back-to-landing"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                borderRadius: '9999px',
                padding: '6px 14px',
                color: '#C7D2FE',
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <ArrowLeft size={16} />
              <span>← Back to VocabBridge Landing Page</span>
            </button>
          </div>
        )}

        {/* Header Branding */}
        <header className="normal-header">
          <div className="normal-brand-badge">
            <BookOpen size={16} className="text-brand-purple" />
            <span className="brand-name">Vocab<span className="brand-bold">Bridge</span></span>
            <span className="brand-tag">Learner Hub</span>
          </div>

          <h1 className="normal-title">
            {mode === 'signin' ? 'Welcome back, Learner!' : 'Begin Your Vocabulary Journey'}
          </h1>
          <p className="normal-subtitle">
            {mode === 'signin'
              ? 'Sign in to continue your personalized spaced repetition daily streak.'
              : 'Join thousands expanding their vocabulary for daily speaking, exams, and career.'}
          </p>

          {/* Quick Demo Fill Bar */}
          <div className="normal-demo-bar">
            <span className="demo-label">⚡ Fast Fill Profiles:</span>
            <button
              type="button"
              onClick={() => handleQuickDemo('emma')}
              className="normal-demo-chip"
            >
              🌟 Emma (Daily Learner)
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('marcus')}
              className="normal-demo-chip"
            >
              📚 Marcus (GRE Exam Prep)
            </button>
          </div>
        </header>

        {/* Clean Glassmorphic Card */}
        <div className="normal-card">
          {/* Sign In vs Sign Up Tabs */}
          <div className="normal-tab-nav">
            <button
              type="button"
              onClick={() => { setMode('signin'); setErrorMsg(''); }}
              className={`normal-tab-btn ${mode === 'signin' ? 'active' : ''}`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setMode('signup'); setErrorMsg(''); }}
              className={`normal-tab-btn ${mode === 'signup' ? 'active' : ''}`}
            >
              Create Account
            </button>
          </div>

          {errorMsg && (
            <div className="normal-error-alert">
              <AlertCircle size={18} />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Social One-Tap Logins */}
          <div className="social-login-grid">
            <button
              type="button"
              onClick={() => handleSocialLogin('Google')}
              className="btn-social btn-google"
            >
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
              </svg>
              <span>Google</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialLogin('Apple')}
              className="btn-social btn-apple"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.62-.76 1.05-1.82.93-2.87-1 .04-2.21.67-2.92 1.5-.56.64-1.05 1.72-.92 2.74 1.12.09 2.27-.58 2.91-1.37z"/>
              </svg>
              <span>Apple</span>
            </button>

            <button
              type="button"
              onClick={() => handleSocialLogin('GitHub')}
              className="btn-social btn-github"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              <span>GitHub</span>
            </button>
          </div>

          <div className="normal-divider">
            <span className="divider-line"></span>
            <span className="divider-text">or with email</span>
            <span className="divider-line"></span>
          </div>

          <form onSubmit={handleSubmit} className="normal-form">
            {mode === 'signup' && (
              <>
                <div className="normal-field-group mb-3">
                  <label className="normal-label">Your Name</label>
                  <div className="normal-input-wrap">
                    <User size={18} className="normal-field-icon" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Morgan"
                      className="normal-input"
                      required
                    />
                  </div>
                </div>
                <div className="normal-field-group mb-3">
                  <label className="normal-label">Age Verification (13+ for Adults Mode)</label>
                  <div className="normal-input-wrap">
                    <Compass size={18} className="normal-field-icon" />
                    <input
                      type="number"
                      min={13}
                      max={120}
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      className="normal-input"
                      required
                    />
                  </div>
                </div>
              </>
            )}

            <div className="normal-field-group mb-3">
              <label className="normal-label">Email Address</label>
              <div className="normal-input-wrap">
                <Mail size={18} className="normal-field-icon" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@example.com"
                  className="normal-input"
                />
              </div>
            </div>

            <div className="normal-field-group mb-3">
              <div className="normal-label-row">
                <label className="normal-label">Password</label>
                {mode === 'signin' && (
                  <button
                    type="button"
                    onClick={() => { setShowForgotModal(true); setForgotSent(false); }}
                    className="forgot-link-btn"
                  >
                    Forgot password?
                  </button>
                )}
              </div>
              <div className="normal-input-wrap">
                <Lock size={18} className="normal-field-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={mode === 'signup' ? 'Create a secure password' : 'Enter your password'}
                  className="normal-input pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="btn-toggle-eye"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Password strength meter for sign up */}
              {mode === 'signup' && password && (
                <div className="pass-strength-container mt-2">
                  <div className="strength-bar-bg">
                    <div
                      className="strength-bar-fill"
                      style={{
                        width: getStrengthText().width,
                        backgroundColor: getStrengthText().color
                      }}
                    ></div>
                  </div>
                  <div className="strength-label-row">
                    <span className="strength-status" style={{ color: getStrengthText().color }}>
                      Password Strength: {getStrengthText().label}
                    </span>
                    <span className="strength-tip">Minimum 8 characters</span>
                  </div>
                </div>
              )}
            </div>

            {/* Learning Goal Selector for Sign Up */}
            {mode === 'signup' && (
              <div className="normal-field-group mb-4">
                <label className="normal-label">Primary Learning Focus</label>
                <div className="goal-options-grid">
                  {[
                    { id: 'daily', label: 'Daily Speaking & Fluency', icon: '💬' },
                    { id: 'exam', label: 'GRE / TOEFL / IELTS Exam', icon: '🎓' },
                    { id: 'career', label: 'Career & Writing Polish', icon: '💼' },
                    { id: 'literature', label: 'Novels & Literary Depth', icon: '📖' }
                  ].map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setLearningGoal(g.id)}
                      className={`goal-btn ${learningGoal === g.id ? 'active' : ''}`}
                    >
                      <span className="goal-icon">{g.icon}</span>
                      <span className="goal-text">{g.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mode === 'signin' && (
              <div className="normal-checkbox-row mb-4">
                <label className="normal-checkbox-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="normal-checkbox"
                  />
                  <span>Keep me signed in on this computer</span>
                </label>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-normal-submit"
            >
              <span>{loading ? 'Signing in...' : mode === 'signin' ? 'Sign In to Dashboard' : 'Create My Free Account'}</span>
              <ArrowRight size={18} />
            </button>
          </form>

          {/* Card footer switch */}
          <div className="normal-card-footer">
            <span className="footer-switch-text">
              {mode === 'signin' ? "Don't have an account yet?" : 'Already have an account?'}
            </span>
            <button
              type="button"
              onClick={() => {
                setMode(mode === 'signin' ? 'signup' : 'signin')
                setErrorMsg('')
              }}
              className="footer-switch-btn"
            >
              {mode === 'signin' ? 'Sign up for free' : 'Log in here'}
            </button>
          </div>
        </div>

        {/* Feature highlight badges */}
        <div className="normal-perks-row">
          <div className="perk-item">
            <CheckCircle2 size={16} className="text-brand-purple" />
            <span>Spaced Repetition Engine</span>
          </div>
          <div className="perk-item">
            <Sparkles size={16} className="text-brand-purple" />
            <span>Interactive Word Quizzes</span>
          </div>
          <div className="perk-item">
            <Compass size={16} className="text-brand-purple" />
            <span>Daily Streak Tracking</span>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div className="modal-backdrop">
          <div className="forgot-modal-card">
            <div className="modal-close-row">
              <h3 className="modal-title">Reset Your Password</h3>
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="btn-modal-close"
              >
                <X size={20} />
              </button>
            </div>

            {!forgotSent ? (
              <form onSubmit={handleForgotSubmit}>
                <p className="modal-desc">
                  Enter your email address and we'll send you a secure magic link to reset your password.
                </p>
                <div className="normal-field-group mb-4">
                  <label className="normal-label">Account Email</label>
                  <div className="normal-input-wrap">
                    <Mail size={18} className="normal-field-icon" />
                    <input
                      type="email"
                      required
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="alex@example.com"
                      className="normal-input"
                    />
                  </div>
                </div>
                <button type="submit" className="btn-normal-submit">
                  Send Recovery Link
                </button>
              </form>
            ) : (
              <div className="forgot-success-box">
                <CheckCircle2 size={36} className="text-emerald mb-2" />
                <h4 className="success-heading">Recovery Email Dispatched!</h4>
                <p className="success-body">
                  We sent a secure password reset link to <strong>{forgotEmail}</strong>. Please check your inbox and spam folder.
                </p>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(false)}
                  className="btn-normal-submit mt-3"
                >
                  Return to Sign In
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        .normal-login-wrapper {
          min-height: 100vh;
          background: #0F172A;
          color: #F8FAFC;
          font-family: 'Inter', -apple-system, sans-serif;
          position: relative;
          overflow: hidden;
          padding: 40px 20px 80px 20px;
        }

        .normal-ambient-gradient {
          position: absolute;
          width: 550px;
          height: 550px;
          border-radius: 50%;
          filter: blur(140px);
          pointer-events: none;
          opacity: 0.22;
        }

        .glow-indigo {
          top: -120px;
          left: 10%;
          background: #6366F1;
        }

        .glow-violet {
          bottom: -120px;
          right: 10%;
          background: #8B5CF6;
        }

        .normal-container {
          max-width: 540px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .normal-header {
          text-align: center;
          margin-bottom: 28px;
        }

        .normal-brand-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(99, 102, 241, 0.12);
          border: 1px solid rgba(99, 102, 241, 0.25);
          margin-bottom: 16px;
        }

        .brand-name {
          font-size: 0.95rem;
          color: #E2E8F0;
        }

        .brand-bold {
          font-weight: 800;
          color: #818CF8;
        }

        .brand-tag {
          font-size: 0.72rem;
          font-weight: 700;
          background: rgba(99, 102, 241, 0.2);
          color: #A5B4FC;
          padding: 2px 6px;
          border-radius: 4px;
          text-transform: uppercase;
        }

        .normal-title {
          font-size: 2rem;
          font-weight: 800;
          letter-spacing: -0.02em;
          color: #FFFFFF;
          margin-bottom: 8px;
        }

        .normal-subtitle {
          font-size: 0.95rem;
          color: #94A3B8;
          line-height: 1.5;
          max-width: 440px;
          margin: 0 auto 16px auto;
        }

        .normal-demo-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .demo-label {
          font-size: 0.8rem;
          color: #64748B;
          font-weight: 600;
        }

        .normal-demo-chip {
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.12);
          color: #E2E8F0;
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .normal-demo-chip:hover {
          background: rgba(99, 102, 241, 0.2);
          border-color: rgba(99, 102, 241, 0.4);
          color: #A5B4FC;
        }

        .normal-card {
          background: rgba(30, 41, 59, 0.75);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 20px;
          padding: 32px;
          box-shadow: 0 20px 40px -15px rgba(0, 0, 0, 0.5);
        }

        .normal-tab-nav {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4px;
          background: rgba(15, 23, 42, 0.6);
          padding: 4px;
          border-radius: 12px;
          margin-bottom: 24px;
        }

        .normal-tab-btn {
          padding: 10px 14px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: #94A3B8;
          font-size: 0.9rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .normal-tab-btn.active {
          background: #6366F1;
          color: #FFFFFF;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
        }

        .normal-error-alert {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #FCA5A5;
          padding: 10px 14px;
          border-radius: 10px;
          margin-bottom: 20px;
          font-size: 0.88rem;
        }

        .social-login-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 10px;
          margin-bottom: 20px;
        }

        .btn-social {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background: rgba(15, 23, 42, 0.6);
          color: #E2E8F0;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .btn-social:hover {
          background: rgba(255, 255, 255, 0.08);
          border-color: rgba(255, 255, 255, 0.25);
          transform: translateY(-1px);
        }

        .normal-divider {
          display: flex;
          align-items: center;
          margin: 20px 0;
        }

        .divider-line {
          flex: 1;
          height: 1px;
          background: rgba(255, 255, 255, 0.1);
        }

        .divider-text {
          padding: 0 12px;
          font-size: 0.8rem;
          color: #64748B;
        }

        .normal-field-group {
          display: flex;
          flex-direction: column;
        }

        .normal-label-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 6px;
        }

        .normal-label {
          font-size: 0.85rem;
          font-weight: 600;
          color: #CBD5E1;
          margin-bottom: 6px;
        }

        .forgot-link-btn {
          background: none;
          border: none;
          color: #818CF8;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          padding: 0;
        }

        .forgot-link-btn:hover {
          text-decoration: underline;
        }

        .normal-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .normal-field-icon {
          position: absolute;
          left: 14px;
          color: #64748B;
          pointer-events: none;
        }

        .normal-input {
          width: 100%;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          color: #FFFFFF;
          padding: 12px 14px 12px 42px;
          font-size: 0.95rem;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        .normal-input.pr-10 {
          padding-right: 42px;
        }

        .normal-input:focus {
          outline: none;
          border-color: #6366F1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.25);
        }

        .btn-toggle-eye {
          position: absolute;
          right: 12px;
          background: none;
          border: none;
          color: #64748B;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 4px;
        }

        .btn-toggle-eye:hover {
          color: #E2E8F0;
        }

        /* Password strength meter */
        .pass-strength-container {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .strength-bar-bg {
          width: 100%;
          height: 5px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 999px;
          overflow: hidden;
        }

        .strength-bar-fill {
          height: 100%;
          border-radius: 999px;
          transition: all 0.3s ease;
        }

        .strength-label-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.72rem;
        }

        .strength-status {
          font-weight: 700;
        }

        .strength-tip {
          color: #64748B;
        }

        /* Learning Goal Grid */
        .goal-options-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        .goal-btn {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(15, 23, 42, 0.5);
          color: #CBD5E1;
          font-size: 0.8rem;
          font-weight: 600;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .goal-btn:hover {
          background: rgba(99, 102, 241, 0.1);
          border-color: rgba(99, 102, 241, 0.3);
        }

        .goal-btn.active {
          background: rgba(99, 102, 241, 0.2);
          border-color: #6366F1;
          color: #FFFFFF;
        }

        .goal-icon {
          font-size: 1.1rem;
        }

        .normal-checkbox-row {
          display: flex;
          align-items: center;
        }

        .normal-checkbox-label {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.85rem;
          color: #94A3B8;
          cursor: pointer;
        }

        .normal-checkbox {
          width: 16px;
          height: 16px;
          accent-color: #6366F1;
          border-radius: 4px;
          cursor: pointer;
        }

        .btn-normal-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          width: 100%;
          padding: 14px 20px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
          color: #FFFFFF;
          font-size: 0.98rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 16px rgba(99, 102, 241, 0.35);
        }

        .btn-normal-submit:hover {
          background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
          box-shadow: 0 6px 22px rgba(99, 102, 241, 0.5);
          transform: translateY(-1px);
        }

        .normal-card-footer {
          margin-top: 24px;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          text-align: center;
          font-size: 0.88rem;
        }

        .footer-switch-text {
          color: #94A3B8;
          margin-right: 6px;
        }

        .footer-switch-btn {
          background: none;
          border: none;
          color: #818CF8;
          font-weight: 700;
          font-size: 0.88rem;
          cursor: pointer;
          padding: 0;
        }

        .footer-switch-btn:hover {
          text-decoration: underline;
        }

        .normal-perks-row {
          display: flex;
          align-items: center;
          justify-content: space-around;
          margin-top: 24px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .perk-item {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8rem;
          color: #94A3B8;
        }

        .text-brand-purple {
          color: #818CF8;
        }

        .text-emerald {
          color: #10B981;
        }

        /* Modal Styles */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
        }

        .forgot-modal-card {
          width: 100%;
          max-width: 440px;
          background: #1E293B;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 18px;
          padding: 28px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.6);
        }

        .modal-close-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .modal-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: #FFFFFF;
        }

        .btn-modal-close {
          background: none;
          border: none;
          color: #94A3B8;
          cursor: pointer;
        }

        .btn-modal-close:hover {
          color: #FFFFFF;
        }

        .modal-desc {
          font-size: 0.9rem;
          color: #94A3B8;
          margin-bottom: 20px;
          line-height: 1.4;
        }

        .forgot-success-box {
          text-align: center;
          padding: 10px 0;
        }

        .success-heading {
          font-size: 1.2rem;
          font-weight: 700;
          color: #FFFFFF;
          margin-bottom: 6px;
        }

        .success-body {
          font-size: 0.9rem;
          color: #94A3B8;
          line-height: 1.4;
        }

        @media (max-width: 500px) {
          .normal-card {
            padding: 22px 18px;
          }
          .social-login-grid {
            grid-template-columns: 1fr;
          }
          .goal-options-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  )
}
