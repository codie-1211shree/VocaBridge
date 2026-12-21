import React, { useState } from 'react'
import {
  X,
  Lock,
  Mail,
  User,
  Eye,
  EyeOff,
  Sparkles,
  Gamepad2,
  Briefcase,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Check,
  Zap,
  Star
} from 'lucide-react'
import confetti from 'canvas-confetti'
import { sounds } from '../../utils/soundEffects'
import backendApi from '../../services/backendApi'

export default function AuthModal({
  isOpen,
  onClose,
  initialMode = 'signin', // 'signin' | 'signup'
  initialPersona = 'normal', // 'kid' | 'normal' | 'professional'
  onAuthSuccess
}) {
  const [activeTab, setActiveTab] = useState(initialMode)
  const [persona, setPersona] = useState(initialPersona)
  const [name, setName] = useState('')
  const [age, setAge] = useState(initialPersona === 'kid' ? 6 : initialPersona === 'professional' ? 28 : 22)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [errorMsg, setErrorMsg] = useState('')
  const [successMsg, setSuccessMsg] = useState('')
  const [loading, setLoading] = useState(false)
  const [showForgotDialog, setShowForgotDialog] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotSent, setForgotSent] = useState(false)

  if (!isOpen) return null

  // Password strength logic
  const calculateStrength = (pass) => {
    let score = 0
    if (pass.length >= 8) score++
    if (/[A-Z]/.test(pass) && /[a-z]/.test(pass)) score++
    if (/[0-9]/.test(pass)) score++
    if (/[^A-Za-z0-9]/.test(pass)) score++
    return score
  }

  const passStrength = calculateStrength(password)
  const getStrengthMeta = () => {
    if (!password) return { label: 'Empty', color: '#64748B', width: '0%' }
    if (passStrength <= 1) return { label: 'Weak', color: '#EF4444', width: '25%' }
    if (passStrength === 2) return { label: 'Fair', color: '#F59E0B', width: '50%' }
    if (passStrength === 3) return { label: 'Good', color: '#3B82F6', width: '75%' }
    return { label: 'Strong & Secure', color: '#10B981', width: '100%' }
  }

  const handleSelectPersona = (p) => {
    sounds.playPop()
    setPersona(p)
    setAge(p === 'kid' ? 6 : p === 'professional' ? 28 : 22)
    setErrorMsg('')
  }

  // Quick One-Click Demo Logins
  const handleDemoLogin = async (demoKey) => {
    sounds.playClick()
    setLoading(true)
    setErrorMsg('')

    try {
      let targetEmail = 'emma.watson@gmail.com'
      let targetPersona = 'normal'

      if (demoKey === 'kid') {
        targetEmail = 'leo@wonderkids.com'
        targetPersona = 'kid'
      } else if (demoKey === 'pro') {
        targetEmail = 'sarah.lin@stripe.com'
        targetPersona = 'professional'
      }

      const session = await backendApi.auth.login({
        email: targetEmail,
        password: 'Password123!',
        persona: targetPersona,
        rememberMe: true
      })

      sounds.playCheer()
      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } })
      } catch (e) {}

      if (onAuthSuccess) onAuthSuccess(session.user)
      onClose()
    } catch (err) {
      setErrorMsg(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please enter a valid email address.')
      return
    }

    if (password.length < 8 || !/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
      setErrorMsg('Password must be at least 8 characters and include both letters and numbers.')
      return
    }

    if (activeTab === 'signup') {
      if (password !== confirmPassword) {
        setErrorMsg('Passwords do not match.')
        return
      }
      if (!name.trim()) {
        setErrorMsg('Please enter your full name or nickname.')
        return
      }
      const parsedAge = Number(age)
      if (!Number.isInteger(parsedAge) || parsedAge < 3 || parsedAge > 120) {
        setErrorMsg('Please enter a valid age between 3 and 120.')
        return
      }
      if (persona === 'kid' && (parsedAge < 3 || parsedAge > 12)) {
        setErrorMsg('Kids Mode is exclusively for ages 3 to 12. Please select Adults or Professionals Mode.')
        return
      }
      if (persona === 'normal' && parsedAge < 13) {
        setErrorMsg('Learners under 13 must create a Kids Mode account for age-appropriate content.')
        return
      }
      if (persona === 'professional' && parsedAge < 16) {
        setErrorMsg('Professionals Mode requires learners to be at least 16 years old.')
        return
      }
    }

    setLoading(true)
    sounds.playClick()

    try {
      let session
      if (activeTab === 'signin') {
        session = await backendApi.auth.login({
          email,
          password,
          persona,
          rememberMe
        })
      } else {
        session = await backendApi.auth.signup({
          name,
          email,
          password,
          persona,
          age: Number(age),
          department: persona === 'professional' ? 'Executive & Strategy' : undefined
        })
      }

      sounds.playCheer()
      try {
        confetti({ particleCount: 85, spread: 70, origin: { y: 0.55 } })
      } catch (e) {}

      if (onAuthSuccess) onAuthSuccess(session.user)
      onClose()
    } catch (err) {
      setErrorMsg(err.message || 'Authentication error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleForgotPasswordSubmit = (e) => {
    e.preventDefault()
    if (!forgotEmail || !forgotEmail.includes('@')) {
      return
    }
    sounds.playClick()
    setForgotSent(true)
    setTimeout(() => {
      setForgotSent(false)
      setShowForgotDialog(false)
    }, 2500)
  }

  return (
    <div className="auth-modal-backdrop" onClick={onClose}>
      <div className="auth-modal-card page-fade-in" onClick={(e) => e.stopPropagation()}>
        
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="auth-modal-close"
          aria-label="Close authentication modal"
        >
          <X size={20} />
        </button>

        {/* Modal Top Header */}
        <div className="auth-modal-header">
          <div className="auth-badge-row">
            <span className="auth-brand-pill">
              <Sparkles size={14} className="text-indigo" />
              <span>VocabBridge Unified Identity</span>
            </span>
          </div>

          <h2 className="auth-modal-title">
            {activeTab === 'signin' ? 'Sign In to Your Journey' : 'Create Your VocabBridge Account'}
          </h2>
          <p className="auth-modal-subtitle">
            One account connects personalized vocabulary learning across Kids, Adults & Professionals
          </p>

          {/* Persona Selection Pills */}
          <div className="auth-persona-selector">
            <button
              type="button"
              onClick={() => handleSelectPersona('kid')}
              className={`persona-pill-btn ${persona === 'kid' ? 'active-kid' : ''}`}
            >
              <Gamepad2 size={16} />
              <span>Kids (Ages 3-12)</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectPersona('normal')}
              className={`persona-pill-btn ${persona === 'normal' ? 'active-adult' : ''}`}
            >
              <User size={16} />
              <span>Adults (Everyday)</span>
            </button>

            <button
              type="button"
              onClick={() => handleSelectPersona('professional')}
              className={`persona-pill-btn ${persona === 'professional' ? 'active-pro' : ''}`}
            >
              <Briefcase size={16} />
              <span>Professionals</span>
            </button>
          </div>

          {/* Auth Mode Tabs (Sign In / Sign Up) */}
          <div className="auth-mode-tabs">
            <button
              type="button"
              onClick={() => { setActiveTab('signin'); setErrorMsg(''); }}
              className={`auth-mode-tab ${activeTab === 'signin' ? 'active' : ''}`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => { setActiveTab('signup'); setErrorMsg(''); }}
              className={`auth-mode-tab ${activeTab === 'signup' ? 'active' : ''}`}
            >
              Create Account
            </button>
          </div>
        </div>

        {/* Error / Alert Message */}
        {errorMsg && (
          <div className="auth-alert-box alert-error">
            <AlertCircle size={18} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Quick 1-Click Evaluation Bar */}
        <div className="demo-accounts-bar">
          <span className="demo-bar-label">
            <Zap size={14} className="text-amber" />
            <span>Instant 1-Click Demo Login:</span>
          </span>
          <div className="demo-buttons-group">
            <button
              type="button"
              onClick={() => handleDemoLogin('kid')}
              className="btn-demo-quick demo-kid"
              title="Test with pre-seeded Kid profile (Leo, Age 6)"
            >
              🦁 Kid (Leo)
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin('normal')}
              className="btn-demo-quick demo-adult"
              title="Test with pre-seeded Adult profile (Emma Watson)"
            >
              🎓 Adult (Emma)
            </button>
            <button
              type="button"
              onClick={() => handleDemoLogin('pro')}
              className="btn-demo-quick demo-pro"
              title="Test with pre-seeded Executive profile (Sarah Lin, VP)"
            >
              💼 Pro (Sarah)
            </button>
          </div>
        </div>

        {/* Authentication Form */}
        <form onSubmit={handleSubmit} className="auth-form-body">
          {activeTab === 'signup' && (
            <>
              <div className="form-field-group">
                <label className="form-label" htmlFor="auth-name-input">Full Name / Display Name</label>
                <div className="input-with-icon">
                  <User size={18} className="field-icon" />
                  <input
                    id="auth-name-input"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={persona === 'kid' ? 'Little Hero Name' : 'e.g. Alex Morgan'}
                    className="auth-input"
                    required
                  />
                </div>
              </div>

              <div className="form-field-group">
                <label className="form-label" htmlFor="auth-age-input">
                  Age Verification {persona === 'kid' ? '(Ages 3–12)' : persona === 'professional' ? '(16+)' : '(13+)'}
                </label>
                <div className="input-with-icon">
                  <Star size={18} className="field-icon" />
                  <input
                    id="auth-age-input"
                    type="number"
                    min={persona === 'kid' ? 3 : persona === 'professional' ? 16 : 13}
                    max={persona === 'kid' ? 12 : 120}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="auth-input"
                    required
                  />
                </div>
              </div>
            </>
          )}

          <div className="form-field-group">
            <label className="form-label" htmlFor="auth-email-input">Email Address</label>
            <div className="input-with-icon">
              <Mail size={18} className="field-icon" />
              <input
                id="auth-email-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="auth-input"
                required
              />
            </div>
          </div>

          <div className="form-field-group">
            <div className="field-label-between">
              <label className="form-label" htmlFor="auth-password-input">Password</label>
              {activeTab === 'signin' && (
                <button
                  type="button"
                  onClick={() => setShowForgotDialog(true)}
                  className="btn-forgot-link"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="input-with-icon">
              <Lock size={18} className="field-icon" />
              <input
                id="auth-password-input"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="auth-input"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="btn-toggle-eye"
                tabIndex={-1}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Password strength meter for registration */}
            {activeTab === 'signup' && password && (
              <div className="password-strength-wrap">
                <div className="strength-bar-track">
                  <div
                    className="strength-bar-indicator"
                    style={{
                      width: getStrengthMeta().width,
                      backgroundColor: getStrengthMeta().color
                    }}
                  ></div>
                </div>
                <div className="strength-label-text" style={{ color: getStrengthMeta().color }}>
                  Password Strength: {getStrengthMeta().label}
                </div>
              </div>
            )}
          </div>

          {activeTab === 'signup' && (
            <div className="form-field-group">
              <label className="form-label" htmlFor="auth-confirm-input">Confirm Password</label>
              <div className="input-with-icon">
                <Lock size={18} className="field-icon" />
                <input
                  id="auth-confirm-input"
                  type={showPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  className="auth-input"
                  required
                />
              </div>
            </div>
          )}

          <div className="form-options-row">
            <label className="remember-me-checkbox">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me for 30 days</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`btn-auth-submit ${persona === 'kid' ? 'btn-sub-kid' : (persona === 'professional' ? 'btn-sub-pro' : 'btn-sub-adult')}`}
          >
            {loading ? (
              <span className="submit-loading-dots">Authenticating with Backend...</span>
            ) : (
              <>
                <span>{activeTab === 'signin' ? 'Sign In & Enter Dashboard' : 'Complete Registration & Start Learning'}</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        {/* Security Trust Footer */}
        <div className="auth-modal-footer">
          <ShieldCheck size={16} className="text-emerald" />
          <span>AES-256 encrypted authentication • Multi-persona state synchronization</span>
        </div>

        {/* Forgot Password Dialog Modal */}
        {showForgotDialog && (
          <div className="forgot-dialog-overlay" onClick={() => setShowForgotDialog(false)}>
            <div className="forgot-dialog-card" onClick={(e) => e.stopPropagation()}>
              <h3>Password Reset Simulation</h3>
              <p>Enter your registered account email to receive an instant verification reset token:</p>
              {forgotSent ? (
                <div className="forgot-success-banner">
                  <CheckCircle2 size={24} className="text-emerald" />
                  <div>
                    <strong>Password reset link sent!</strong>
                    <p>Check your email inbox or test with our quick demo credentials.</p>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleForgotPasswordSubmit} className="forgot-form">
                  <input
                    type="email"
                    value={forgotEmail}
                    onChange={(e) => setForgotEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="auth-input"
                    required
                  />
                  <div className="forgot-actions">
                    <button
                      type="button"
                      onClick={() => setShowForgotDialog(false)}
                      className="btn btn-secondary"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-primary">
                      Send Reset Instructions
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}

      </div>

      <style>{`
        .auth-modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.78);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          z-index: 1000;
        }

        .auth-modal-card {
          width: 100%;
          max-width: 540px;
          background: #0F172A;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 24px;
          padding: 2.25rem;
          color: #F8FAFC;
          position: relative;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.65), 0 0 40px rgba(99, 102, 241, 0.15);
          max-height: 90vh;
          overflow-y: auto;
        }

        .auth-modal-close {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #94A3B8;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .auth-modal-close:hover {
          background: rgba(239, 68, 68, 0.2);
          color: #EF4444;
          transform: rotate(90deg);
        }

        .auth-brand-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(99, 102, 241, 0.15);
          border: 1px solid rgba(99, 102, 241, 0.3);
          padding: 0.35rem 0.85rem;
          border-radius: 9999px;
          font-size: 0.8rem;
          font-weight: 700;
          color: #A5B4FC;
          margin-bottom: 0.75rem;
        }

        .auth-modal-title {
          font-size: 1.65rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 0.35rem;
          line-height: 1.2;
        }

        .auth-modal-subtitle {
          font-size: 0.875rem;
          color: #94A3B8;
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        .auth-persona-selector {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }

        .persona-pill-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          padding: 0.6rem 0.5rem;
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          color: #94A3B8;
          font-size: 0.8rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .persona-pill-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          color: #FFFFFF;
        }

        .persona-pill-btn.active-kid {
          background: rgba(255, 107, 107, 0.2);
          border-color: #FF6B6B;
          color: #FF8787;
        }

        .persona-pill-btn.active-adult {
          background: rgba(99, 102, 241, 0.2);
          border-color: #6366F1;
          color: #A5B4FC;
        }

        .persona-pill-btn.active-pro {
          background: rgba(0, 240, 255, 0.2);
          border-color: #00F0FF;
          color: #67E8F9;
        }

        .auth-mode-tabs {
          display: flex;
          background: rgba(255, 255, 255, 0.06);
          border-radius: 12px;
          padding: 4px;
          margin-bottom: 1.25rem;
        }

        .auth-mode-tab {
          flex: 1;
          padding: 0.6rem;
          border: none;
          background: transparent;
          color: #94A3B8;
          font-size: 0.875rem;
          font-weight: 700;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .auth-mode-tab.active {
          background: #1E293B;
          color: #FFFFFF;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .demo-accounts-bar {
          background: rgba(245, 158, 11, 0.1);
          border: 1px dashed rgba(245, 158, 11, 0.35);
          border-radius: 14px;
          padding: 0.75rem 1rem;
          margin-bottom: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .demo-bar-label {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.775rem;
          font-weight: 700;
          color: #FCD34D;
        }

        .demo-buttons-group {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .btn-demo-quick {
          padding: 0.4rem 0.75rem;
          border-radius: 8px;
          font-size: 0.775rem;
          font-weight: 700;
          cursor: pointer;
          border: 1px solid transparent;
          transition: all 0.2s ease;
        }

        .btn-demo-quick.demo-kid {
          background: rgba(255, 107, 107, 0.2);
          border-color: rgba(255, 107, 107, 0.4);
          color: #FFA8A8;
        }
        .btn-demo-quick.demo-kid:hover {
          background: #FF6B6B;
          color: #FFFFFF;
        }

        .btn-demo-quick.demo-adult {
          background: rgba(99, 102, 241, 0.2);
          border-color: rgba(99, 102, 241, 0.4);
          color: #C7D2FE;
        }
        .btn-demo-quick.demo-adult:hover {
          background: #6366F1;
          color: #FFFFFF;
        }

        .btn-demo-quick.demo-pro {
          background: rgba(0, 240, 255, 0.2);
          border-color: rgba(0, 240, 255, 0.4);
          color: #A5F3FC;
        }
        .btn-demo-quick.demo-pro:hover {
          background: #0284C7;
          color: #FFFFFF;
        }

        .auth-alert-box {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          padding: 0.75rem 1rem;
          border-radius: 12px;
          font-size: 0.85rem;
          margin-bottom: 1.25rem;
        }

        .alert-error {
          background: rgba(239, 68, 68, 0.15);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #FCA5A5;
        }

        .form-field-group {
          margin-bottom: 1.1rem;
        }

        .field-label-between {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.4rem;
        }

        .form-label {
          display: block;
          font-size: 0.8rem;
          font-weight: 700;
          color: #CBD5E1;
          margin-bottom: 0.4rem;
        }

        .btn-forgot-link {
          background: transparent;
          border: none;
          color: #818CF8;
          font-size: 0.75rem;
          cursor: pointer;
        }
        .btn-forgot-link:hover {
          text-decoration: underline;
        }

        .input-with-icon {
          position: relative;
          display: flex;
          align-items: center;
        }

        .field-icon {
          position: absolute;
          left: 14px;
          color: #64748B;
        }

        .auth-input {
          width: 100%;
          background: rgba(15, 23, 42, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 12px;
          padding: 0.75rem 1rem 0.75rem 2.6rem;
          color: #FFFFFF;
          font-size: 0.9rem;
          transition: all 0.2s ease;
        }

        .auth-input:focus {
          outline: none;
          border-color: #6366F1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.25);
        }

        .btn-toggle-eye {
          position: absolute;
          right: 14px;
          background: transparent;
          border: none;
          color: #64748B;
          cursor: pointer;
        }

        .password-strength-wrap {
          margin-top: 0.5rem;
        }

        .strength-bar-track {
          height: 4px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 9999px;
          overflow: hidden;
          margin-bottom: 0.35rem;
        }

        .strength-bar-indicator {
          height: 100%;
          transition: all 0.3s ease;
        }

        .strength-label-text {
          font-size: 0.725rem;
          font-weight: 700;
        }

        .form-options-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          font-size: 0.8rem;
          color: #94A3B8;
        }

        .remember-me-checkbox {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          cursor: pointer;
        }

        .btn-auth-submit {
          width: 100%;
          padding: 0.9rem;
          border-radius: 14px;
          border: none;
          font-size: 0.95rem;
          font-weight: 800;
          color: #FFFFFF;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.4);
        }

        .btn-sub-kid {
          background: linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%);
        }
        .btn-sub-adult {
          background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
        }
        .btn-sub-pro {
          background: linear-gradient(135deg, #0284C7 0%, #06B6D4 100%);
        }

        .btn-auth-submit:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px -5px rgba(99, 102, 241, 0.4);
        }

        .auth-modal-footer {
          margin-top: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          font-size: 0.75rem;
          color: #64748B;
          text-align: center;
        }

        .forgot-dialog-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(15, 23, 42, 0.9);
          border-radius: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          z-index: 50;
        }

        .forgot-dialog-card {
          background: #1E293B;
          border: 1px solid rgba(255, 255, 255, 0.15);
          border-radius: 18px;
          padding: 1.75rem;
          max-width: 440px;
          width: 100%;
        }

        .forgot-dialog-card h3 {
          font-size: 1.25rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }

        .forgot-dialog-card p {
          font-size: 0.85rem;
          color: #94A3B8;
          margin-bottom: 1.25rem;
        }

        .forgot-actions {
          display: flex;
          justify-content: flex-end;
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .forgot-success-banner {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: rgba(16, 185, 129, 0.15);
          border: 1px solid rgba(16, 185, 129, 0.3);
          border-radius: 12px;
          padding: 1rem;
          color: #A7F3D0;
        }
      `}</style>
    </div>
  )
}
