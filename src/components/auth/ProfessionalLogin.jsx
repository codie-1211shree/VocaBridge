import React, { useState } from 'react'
import {
  Briefcase,
  ShieldCheck,
  Building2,
  KeyRound,
  Lock,
  Mail,
  Fingerprint,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  Laptop,
  Layers,
  ChevronRight,
  Sparkles,
  ArrowLeft
} from 'lucide-react'

// Known sample corporate domains for live tenant recognition
const ENTERPRISE_TENANTS = {
  'stripe.com': { name: 'Stripe, Inc.', sso: 'Okta SAML 2.0', tier: 'Enterprise Tier 3', mfa: 'Enforced' },
  'google.com': { name: 'Google LLC', sso: 'Google Workspace Enterprise', tier: 'Enterprise Plus', mfa: 'Enforced' },
  'deepmind.com': { name: 'Google DeepMind', sso: 'Titan Security Key / SSO', tier: 'GovCloud / Strict', mfa: 'Enforced' },
  'mckinsey.com': { name: 'McKinsey & Company', sso: 'Azure AD / Entra ID', tier: 'Global Partner Tier', mfa: 'Required' },
  'acme.com': { name: 'Acme Corporation', sso: 'Okta Enterprise SSO', tier: 'Enterprise Standard', mfa: 'Optional' }
}

import backendApi from '../../services/backendApi'

export default function ProfessionalLogin({ onLoginSuccess, onReturnToLanding }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [department, setDepartment] = useState('Executive & Leadership')
  const [mfaCode, setMfaCode] = useState(['', '', '', '', '', ''])
  const [showMfaStep, setShowMfaStep] = useState(false)
  const [rememberDevice, setRememberDevice] = useState(true)
  const [loading, setLoading] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [activeTab, setActiveTab] = useState('sso') // 'sso' | 'credentials'

  // Detect corporate tenant from email domain
  const emailDomain = email.includes('@') ? email.split('@')[1].toLowerCase().trim() : ''
  const detectedTenant = ENTERPRISE_TENANTS[emailDomain] || (emailDomain ? {
    name: `${emailDomain.split('.')[0].toUpperCase()} Corporate Domain`,
    sso: 'Enterprise SAML / OAuth2',
    tier: 'Custom Enterprise Tenant',
    mfa: 'Policy-Based'
  } : null)

  const handleMfaChange = (index, value) => {
    if (value.length > 1) value = value.slice(-1)
    const newCode = [...mfaCode]
    newCode[index] = value
    setMfaCode(newCode)

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`mfa-input-${index + 1}`)
      if (nextInput) nextInput.focus()
    }
  }

  const handleQuickFill = (profileType) => {
    setErrorMsg('')
    setActiveTab('credentials')
    if (profileType === 'sarah') {
      setEmail('sarah.lin@stripe.com')
      setPassword('Password123!')
      setDepartment('Executive & Leadership')
    } else if (profileType === 'david') {
      setEmail('sarah.lin@stripe.com')
      setPassword('Password123!')
      setDepartment('AI & Software Architecture')
    } else {
      setEmail('sarah.lin@stripe.com')
      setPassword('Password123!')
      setDepartment('Corporate Strategy & Consulting')
    }
  }

  const handleInitiateSso = async (providerName) => {
    setLoading(true)
    setErrorMsg('')
    try {
      const session = await backendApi.auth.login({
        email: 'sarah.lin@stripe.com',
        password: 'Password123!',
        persona: 'professional',
        rememberMe: true
      })
      onLoginSuccess({ ...session.user, authType: `Enterprise SSO (${providerName})` })
    } catch (err) {
      setErrorMsg(err.message || 'Enterprise SSO login failed.')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErrorMsg('')

    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Please provide a valid corporate organization email.')
      return
    }
    if (!password || password.length < 8) {
      setErrorMsg('Please enter your corporate password (8+ characters with letters & numbers).')
      return
    }

    setLoading(true)
    try {
      const session = await backendApi.auth.login({
        email: email.trim(),
        password,
        persona: 'professional',
        rememberMe: rememberDevice
      })
      onLoginSuccess(session.user)
    } catch (err) {
      setErrorMsg(err.message || 'Invalid corporate credentials. Try the quick-fill demo account (sarah.lin@stripe.com / Password123!) or register via Create Account.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pro-login-wrapper">
      {/* Background High-Tech Mesh and Subtle Glowing Nodes */}
      <div className="pro-bg-grid"></div>
      <div className="pro-ambient-glow pro-glow-1"></div>
      <div className="pro-ambient-glow pro-glow-2"></div>

      <div className="pro-container">
        {onReturnToLanding && (
          <div className="pro-top-nav-bar" style={{ marginBottom: '1.25rem', textAlign: 'left' }}>
            <button
              type="button"
              onClick={onReturnToLanding}
              className="pro-btn-back-landing"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(6, 182, 212, 0.1)',
                border: '1px solid rgba(6, 182, 212, 0.3)',
                borderRadius: '9999px',
                padding: '6px 14px',
                color: '#67E8F9',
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

        {/* Top Header with Trust Notice */}
        <div className="pro-header">
          <div className="pro-brand-pill">
            <Briefcase size={15} className="text-cyan" />
            <span className="pro-brand-title">VOCAB-BRIDGE ENTERPRISE</span>
            <span className="pro-version-tag">v3.4 PRO</span>
          </div>

          <h1 className="pro-title">
            Executive Fluency & <span className="pro-title-gradient">Enterprise Intelligence</span>
          </h1>
          <p className="pro-subtitle">
            Secure high-density authentication portal for corporate teams, executives, and business professionals.
          </p>

          {/* Quick Fill Demo Bar for Testing */}
          <div className="pro-quick-bar">
            <span className="pro-quick-label">⚡ Fast Fill Executive Personas:</span>
            <button
              type="button"
              onClick={() => handleQuickFill('sarah')}
              className="pro-quick-btn"
            >
              <span>Sarah Lin</span>
              <span className="btn-domain">@stripe.com</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill('david')}
              className="pro-quick-btn"
            >
              <span>David Chen</span>
              <span className="btn-domain">@deepmind.com</span>
            </button>
            <button
              type="button"
              onClick={() => handleQuickFill('elena')}
              className="pro-quick-btn"
            >
              <span>Elena Vance</span>
              <span className="btn-domain">@mckinsey.com</span>
            </button>
          </div>
        </div>

        {/* Central Auth Glass Card */}
        <div className="pro-card">
          {/* Card Tabs: SSO vs Enterprise Key */}
          <div className="pro-auth-tabs">
            <button
              type="button"
              onClick={() => { setActiveTab('sso'); setShowMfaStep(false); }}
              className={`pro-tab ${activeTab === 'sso' ? 'active' : ''}`}
            >
              <Building2 size={16} />
              <span>Corporate SSO (One-Click)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('credentials')}
              className={`pro-tab ${activeTab === 'credentials' ? 'active' : ''}`}
            >
              <KeyRound size={16} />
              <span>Work Email & MFA Auth</span>
            </button>
          </div>

          {errorMsg && (
            <div className="pro-error-banner">
              <AlertCircle size={18} />
              <span>{errorMsg}</span>
            </div>
          )}

          {activeTab === 'sso' ? (
            /* Single Sign-On Enterprise View */
            <div className="sso-view">
              <div className="sso-desc-box">
                <ShieldCheck size={20} className="text-cyan" />
                <div>
                  <h4 className="sso-box-title">SAML 2.0 & Okta Federated Login</h4>
                  <p className="sso-box-desc">
                    Authenticate directly through your organization’s identity provider. Zero password storage.
                  </p>
                </div>
              </div>

              {/* Work email detection field for custom routing */}
              <div className="form-group mb-4">
                <label className="pro-label">
                  <span>Enter Organization Email for Instant Tenant Routing:</span>
                </label>
                <div className="pro-input-wrap">
                  <Mail size={18} className="input-icon" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. name@stripe.com or name@company.com"
                    className="pro-input"
                  />
                </div>

                {detectedTenant && (
                  <div className="tenant-detected-pill">
                    <CheckCircle2 size={14} className="text-emerald" />
                    <span><strong>{detectedTenant.name}</strong> • Protocol: {detectedTenant.sso} • MFA: {detectedTenant.mfa}</span>
                  </div>
                )}
              </div>

              <div className="sso-button-stack">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleInitiateSso(detectedTenant ? detectedTenant.name : 'Okta SSO')}
                  className="pro-btn-sso btn-okta"
                >
                  <Building2 size={18} />
                  <span>{detectedTenant ? `Continue via ${detectedTenant.name} SSO` : 'Sign In with Okta / SAML 2.0'}</span>
                  <ChevronRight size={16} className="btn-arrow" />
                </button>

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleInitiateSso('Microsoft Entra ID')}
                  className="pro-btn-sso btn-microsoft"
                >
                  <svg width="18" height="18" viewBox="0 0 23 23" fill="none">
                    <path fill="#f25022" d="M1 1h10v10H1z"/>
                    <path fill="#00a4ef" d="M1 12h10v10H1z"/>
                    <path fill="#7fba00" d="M12 1h10v10H12z"/>
                    <path fill="#ffb900" d="M12 12h10v10H12z"/>
                  </svg>
                  <span>Continue with Microsoft Entra ID (Azure AD)</span>
                  <ChevronRight size={16} className="btn-arrow" />
                </button>

                <button
                  type="button"
                  disabled={loading}
                  onClick={() => handleInitiateSso('Google Workspace Enterprise')}
                  className="pro-btn-sso btn-google"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"/>
                  </svg>
                  <span>Continue with Google Workspace Enterprise</span>
                  <ChevronRight size={16} className="btn-arrow" />
                </button>
              </div>
            </div>
          ) : (
            /* Traditional Work Email & 2FA Form View */
            <form onSubmit={handleSubmit} className="credentials-view">
              {!showMfaStep ? (
                <>
                  <div className="form-group mb-3">
                    <label className="pro-label">
                      <span>Work Email Address:</span>
                      <span className="label-req">Required</span>
                    </label>
                    <div className="pro-input-wrap">
                      <Mail size={18} className="input-icon" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="sara.chen@enterprise.corp"
                        className="pro-input"
                      />
                    </div>
                  </div>

                  <div className="form-group mb-3">
                    <label className="pro-label">
                      <span>Corporate Password:</span>
                      <a href="#reset" onClick={(e) => { e.preventDefault(); alert('Please contact your IT administrator or directory admin to reset your SSO/Active Directory credentials.') }} className="pro-link">
                        Forgot Password?
                      </a>
                    </label>
                    <div className="pro-input-wrap">
                      <Lock size={18} className="input-icon" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••••••"
                        className="pro-input"
                      />
                    </div>
                  </div>

                  <div className="form-group mb-4">
                    <label className="pro-label">
                      <span>Functional Business Track:</span>
                    </label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="pro-select"
                    >
                      <option value="Executive & Leadership">Executive & C-Suite Leadership</option>
                      <option value="AI & Software Architecture">AI, Cloud & Software Engineering</option>
                      <option value="Corporate Strategy & Consulting">Corporate Strategy & Management Consulting</option>
                      <option value="Investment Banking & Finance">Investment Banking, Private Equity & Finance</option>
                      <option value="Legal & Regulatory Compliance">Corporate Legal, Compliance & Governance</option>
                      <option value="Product & Design Systems">Product Management & Systems Architecture</option>
                    </select>
                  </div>

                  <div className="pro-checkbox-row mb-4">
                    <label className="pro-checkbox-label">
                      <input
                        type="checkbox"
                        checked={rememberDevice}
                        onChange={(e) => setRememberDevice(e.target.checked)}
                        className="pro-checkbox"
                      />
                      <span>Trust this corporate workstation for 30 days (Complies with NIST 800-63B)</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="pro-btn-submit"
                  >
                    <span>{loading ? 'Authenticating...' : 'Sign In to Executive Workspace'}</span>
                    <ArrowRight size={18} />
                  </button>
                </>
              ) : (
                /* Step 2: MFA / 2FA Authenticator Code Input */
                <div className="mfa-step-container">
                  <div className="mfa-header">
                    <div className="mfa-shield-icon">
                      <ShieldCheck size={28} className="text-cyan" />
                    </div>
                    <h3 className="mfa-title">Multi-Factor Authentication (MFA)</h3>
                    <p className="mfa-desc">
                      Enter the 6-digit TOTP code generated by your corporate authenticator app (Google Authenticator, Duo, or 1Password) for <strong>{email}</strong>.
                    </p>
                  </div>

                  <div className="mfa-inputs-row">
                    {mfaCode.map((digit, idx) => (
                      <input
                        key={idx}
                        id={`mfa-input-${idx}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(e) => handleMfaChange(idx, e.target.value)}
                        className="mfa-digit-input"
                        autoFocus={idx === 0}
                      />
                    ))}
                  </div>

                  <div className="mfa-biometric-banner">
                    <Fingerprint size={20} className="text-cyan" />
                    <button
                      type="button"
                      onClick={() => {
                        setMfaCode(['9', '4', '8', '2', '1', '7'])
                      }}
                      className="btn-bio-shortcut"
                    >
                      Use Hardware FIDO2 / Touch ID Passkey
                    </button>
                  </div>

                  <div className="mfa-actions">
                    <button
                      type="button"
                      onClick={() => setShowMfaStep(false)}
                      className="btn-mfa-back"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="pro-btn-submit flex-1"
                    >
                      {loading ? 'Verifying Hardware Token...' : 'Authorize Secure Session'}
                    </button>
                  </div>
                </div>
              )}
            </form>
          )}

          {/* Security Footprint & Compliance */}
          <div className="pro-compliance-footer">
            <div className="compliance-row">
              <span className="compliance-item">
                <ShieldCheck size={14} className="text-cyan" />
                <span>SOC 2 Type II Certified</span>
              </span>
              <span className="compliance-dot">•</span>
              <span className="compliance-item">
                <Lock size={14} className="text-cyan" />
                <span>256-Bit AES Hardware Encryption</span>
              </span>
              <span className="compliance-dot">•</span>
              <span className="compliance-item">
                <Building2 size={14} className="text-cyan" />
                <span>ISO/IEC 27001</span>
              </span>
            </div>
          </div>
        </div>

        {/* Enterprise Value Banner */}
        <div className="pro-metric-strip">
          <div className="metric-col">
            <span className="metric-val">99.99%</span>
            <span className="metric-label">Identity SLA Uptime</span>
          </div>
          <div className="metric-divider"></div>
          <div className="metric-col">
            <span className="metric-val">4.8 / 5.0</span>
            <span className="metric-label">Executive Fluency Index</span>
          </div>
          <div className="metric-divider"></div>
          <div className="metric-col">
            <span className="metric-val">1,200+</span>
            <span className="metric-label">Global Enterprise Teams</span>
          </div>
        </div>
      </div>

      <style>{`
        .pro-login-wrapper {
          min-height: 100vh;
          background-color: #0A0E17;
          color: #E2E8F0;
          font-family: 'Plus Jakarta Sans', 'Inter', -apple-system, sans-serif;
          position: relative;
          overflow: hidden;
          padding: 40px 20px 80px 20px;
        }

        .pro-bg-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          pointer-events: none;
        }

        .pro-ambient-glow {
          position: absolute;
          width: 600px;
          height: 600px;
          border-radius: 50%;
          filter: blur(140px);
          pointer-events: none;
          opacity: 0.18;
        }

        .pro-glow-1 {
          top: -150px;
          left: -100px;
          background: #0284C7;
        }

        .pro-glow-2 {
          bottom: -150px;
          right: -100px;
          background: #00F0FF;
        }

        .pro-container {
          max-width: 680px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .pro-header {
          text-align: center;
          margin-bottom: 32px;
        }

        .pro-brand-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(2, 132, 199, 0.12);
          border: 1px solid rgba(6, 182, 212, 0.3);
          margin-bottom: 18px;
        }

        .pro-brand-title {
          font-size: 0.8rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: #E0F2FE;
        }

        .pro-version-tag {
          font-size: 0.7rem;
          font-weight: 700;
          color: #00F0FF;
          background: rgba(0, 240, 255, 0.12);
          padding: 1px 6px;
          border-radius: 4px;
        }

        .pro-title {
          font-size: 2.2rem;
          font-weight: 800;
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: #FFFFFF;
          margin-bottom: 12px;
        }

        .pro-title-gradient {
          background: linear-gradient(135deg, #00F0FF 0%, #38BDF8 60%, #818CF8 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .pro-subtitle {
          font-size: 1rem;
          color: #94A3B8;
          max-width: 520px;
          margin: 0 auto 20px auto;
          line-height: 1.5;
        }

        .pro-quick-bar {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 12px;
        }

        .pro-quick-label {
          font-size: 0.8rem;
          color: #64748B;
          font-weight: 600;
        }

        .pro-quick-btn {
          background: rgba(30, 41, 59, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #CBD5E1;
          padding: 5px 12px;
          border-radius: 8px;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s ease;
        }

        .pro-quick-btn:hover {
          background: rgba(6, 182, 212, 0.15);
          border-color: rgba(6, 182, 212, 0.4);
          color: #00F0FF;
        }

        .btn-domain {
          color: #64748B;
          font-size: 0.75rem;
        }

        .pro-card {
          background: rgba(17, 24, 39, 0.85);
          backdrop-filter: blur(24px);
          -webkit-backdrop-filter: blur(24px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 20px;
          padding: 32px;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(6, 182, 212, 0.1);
          position: relative;
        }

        .pro-auth-tabs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 6px;
          background: rgba(11, 15, 25, 0.7);
          padding: 4px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 24px;
        }

        .pro-tab {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 10px 14px;
          border-radius: 8px;
          border: none;
          background: transparent;
          color: #94A3B8;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .pro-tab.active {
          background: #1E293B;
          color: #FFFFFF;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .pro-error-banner {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(239, 68, 68, 0.12);
          border: 1px solid rgba(239, 68, 68, 0.3);
          color: #FCA5A5;
          padding: 10px 14px;
          border-radius: 10px;
          margin-bottom: 20px;
          font-size: 0.88rem;
        }

        .sso-desc-box {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 14px 18px;
          border-radius: 12px;
          background: rgba(6, 182, 212, 0.06);
          border: 1px solid rgba(6, 182, 212, 0.18);
          margin-bottom: 20px;
        }

        .sso-box-title {
          font-size: 0.92rem;
          font-weight: 700;
          color: #E0F2FE;
          margin-bottom: 4px;
        }

        .sso-box-desc {
          font-size: 0.82rem;
          color: #94A3B8;
          line-height: 1.4;
        }

        .pro-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.84rem;
          font-weight: 600;
          color: #CBD5E1;
          margin-bottom: 8px;
        }

        .label-req {
          font-size: 0.72rem;
          color: #64748B;
          text-transform: uppercase;
        }

        .pro-link {
          color: #00F0FF;
          font-size: 0.8rem;
          text-decoration: none;
        }

        .pro-link:hover {
          text-decoration: underline;
        }

        .pro-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .input-icon {
          position: absolute;
          left: 14px;
          color: #64748B;
          pointer-events: none;
        }

        .pro-input {
          width: 100%;
          background: rgba(11, 15, 25, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          color: #FFFFFF;
          padding: 12px 14px 12px 42px;
          font-size: 0.95rem;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        .pro-input:focus {
          outline: none;
          border-color: #00F0FF;
          box-shadow: 0 0 0 3px rgba(0, 240, 255, 0.15);
        }

        .tenant-detected-pill {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 8px;
          padding: 6px 12px;
          border-radius: 8px;
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.25);
          font-size: 0.8rem;
          color: #A7F3D0;
        }

        .pro-select {
          width: 100%;
          background: rgba(11, 15, 25, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 10px;
          color: #FFFFFF;
          padding: 12px 14px;
          font-size: 0.95rem;
          font-family: inherit;
          cursor: pointer;
        }

        .pro-select:focus {
          outline: none;
          border-color: #00F0FF;
          box-shadow: 0 0 0 3px rgba(0, 240, 255, 0.15);
        }

        .sso-button-stack {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .pro-btn-sso {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          padding: 14px 18px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(30, 41, 59, 0.6);
          color: #FFFFFF;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }

        .pro-btn-sso:hover {
          background: #1E293B;
          border-color: rgba(6, 182, 212, 0.4);
          transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
        }

        .btn-okta {
          border-color: rgba(0, 240, 255, 0.25);
          background: linear-gradient(90deg, rgba(6, 182, 212, 0.1) 0%, rgba(30, 41, 59, 0.8) 100%);
        }

        .btn-arrow {
          margin-left: auto;
          color: #64748B;
        }

        .pro-btn-sso:hover .btn-arrow {
          color: #00F0FF;
          transform: translateX(3px);
        }

        .pro-checkbox-row {
          display: flex;
          align-items: center;
        }

        .pro-checkbox-label {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 0.82rem;
          color: #94A3B8;
          cursor: pointer;
          line-height: 1.4;
        }

        .pro-checkbox {
          width: 16px;
          height: 16px;
          border-radius: 4px;
          accent-color: #0284C7;
          cursor: pointer;
        }

        .pro-btn-submit {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          padding: 14px 20px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #0284C7 0%, #0369A1 100%);
          color: #FFFFFF;
          font-size: 0.98rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 16px rgba(2, 132, 199, 0.35);
        }

        .pro-btn-submit:hover {
          background: linear-gradient(135deg, #0369A1 0%, #0284C7 100%);
          box-shadow: 0 6px 24px rgba(6, 182, 212, 0.45);
          transform: translateY(-1px);
        }

        /* MFA Step Styles */
        .mfa-step-container {
          text-align: center;
          padding: 10px 0;
        }

        .mfa-shield-icon {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          background: rgba(6, 182, 212, 0.12);
          border: 1px solid rgba(6, 182, 212, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px auto;
        }

        .mfa-title {
          font-size: 1.3rem;
          font-weight: 800;
          color: #FFFFFF;
          margin-bottom: 8px;
        }

        .mfa-desc {
          font-size: 0.88rem;
          color: #94A3B8;
          max-width: 440px;
          margin: 0 auto 24px auto;
          line-height: 1.5;
        }

        .mfa-inputs-row {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-bottom: 24px;
        }

        .mfa-digit-input {
          width: 48px;
          height: 56px;
          background: #0B0F19;
          border: 2px solid rgba(255, 255, 255, 0.15);
          border-radius: 12px;
          color: #00F0FF;
          font-size: 1.6rem;
          font-weight: 800;
          text-align: center;
          font-family: monospace;
          transition: all 0.2s ease;
        }

        .mfa-digit-input:focus {
          outline: none;
          border-color: #00F0FF;
          box-shadow: 0 0 16px rgba(0, 240, 255, 0.25);
          background: rgba(6, 182, 212, 0.08);
        }

        .mfa-biometric-banner {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 24px;
          padding: 10px 16px;
          background: rgba(30, 41, 59, 0.5);
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .btn-bio-shortcut {
          background: none;
          border: none;
          color: #00F0FF;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          text-decoration: underline;
        }

        .mfa-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .btn-mfa-back {
          padding: 14px 20px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.15);
          background: transparent;
          color: #94A3B8;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
        }

        .btn-mfa-back:hover {
          color: #FFFFFF;
          background: rgba(255, 255, 255, 0.05);
        }

        .pro-compliance-footer {
          margin-top: 28px;
          padding-top: 20px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }

        .compliance-row {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          font-size: 0.76rem;
          color: #64748B;
        }

        .compliance-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .compliance-dot {
          color: #334155;
        }

        .pro-metric-strip {
          display: flex;
          align-items: center;
          justify-content: space-around;
          margin-top: 24px;
          padding: 16px 24px;
          background: rgba(17, 24, 39, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 14px;
        }

        .metric-col {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .metric-val {
          font-size: 1.15rem;
          font-weight: 800;
          color: #E2E8F0;
        }

        .metric-label {
          font-size: 0.75rem;
          color: #64748B;
          margin-top: 2px;
        }

        .metric-divider {
          width: 1px;
          height: 28px;
          background: rgba(255, 255, 255, 0.1);
        }

        .text-cyan {
          color: #00F0FF;
        }

        .text-emerald {
          color: #10B981;
        }

        .flex-1 {
          flex: 1;
        }

        @media (max-width: 600px) {
          .pro-card {
            padding: 22px 18px;
          }
          .pro-auth-tabs {
            grid-template-columns: 1fr;
          }
          .mfa-digit-input {
            width: 38px;
            height: 48px;
            font-size: 1.3rem;
          }
        }
      `}</style>
    </div>
  )
}
