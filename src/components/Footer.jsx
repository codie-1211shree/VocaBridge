import React, { useState } from 'react'
import { BookOpen, Sparkles, Heart, ArrowUp } from 'lucide-react'
import backendApi from '../services/backendApi'

export default function Footer({ onSelectPage }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState({ type: '', msg: '' })
  const [submitting, setSubmitting] = useState(false)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubscribe = async (e) => {
    e.preventDefault()
    setStatus({ type: '', msg: '' })
    if (!email.trim() || !email.includes('@')) {
      setStatus({ type: 'error', msg: 'Please enter a valid email address.' })
      return
    }
    setSubmitting(true)
    try {
      const res = await backendApi.newsletter.subscribe(email.trim())
      setStatus({ type: 'success', msg: res.message || 'Subscribed!' })
      setEmail('')
    } catch (err) {
      setStatus({ type: 'error', msg: err.message || 'Subscription failed.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <footer className="footer-section">
      <div className="container">
        
        {/* Top Callout CTA Banner */}
        <div className="footer-cta-banner card card-accent-purple">
          <div>
            <h3 className="cta-banner-title">Ready to Bridge Your Vocabulary?</h3>
            <p className="cta-banner-desc">Join thousands of students, professionals, and language enthusiasts today.</p>
          </div>

          <button onClick={() => onSelectPage('practice')} className="btn btn-primary btn-cta">
            <Sparkles size={16} />
            <span>Start Practice Free</span>
          </button>
        </div>

        {/* Footer Navigation Columns */}
        <div className="footer-grid">
          <div className="footer-brand-col">
            <a href="#" onClick={(e) => { e.preventDefault(); onSelectPage('home'); }} className="logo mb-3">
              <div className="logo-icon-wrapper">
                <BookOpen className="logo-icon" />
              </div>
              <span className="logo-text">Vocab<span className="logo-highlight">Bridge</span></span>
            </a>
            <p className="footer-tagline">
              “Bridge the Gap Between Learning Words and Using Them.”
            </p>
            <p className="footer-copy-text">
              Personalized vocabulary learning, interactive flashcard practice, adaptive testing, and long-term retention analytics.
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Platform Pages</h4>
            <ul className="footer-links">
              <li><button onClick={() => onSelectPage('home')} className="footer-link-btn">Home Page</button></li>
              <li><button onClick={() => onSelectPage('usp')} className="footer-link-btn">Why VocabBridge (USP)</button></li>
              <li><button onClick={() => onSelectPage('practice')} className="footer-link-btn">Practice Playground</button></li>
              <li><button onClick={() => onSelectPage('comparison')} className="footer-link-btn">Comparison Matrix</button></li>
              <li><button onClick={() => onSelectPage('dashboard')} className="footer-link-btn">My Dashboard</button></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Interactive Features</h4>
            <ul className="footer-links">
              <li><button onClick={() => onSelectPage('practice')} className="footer-link-btn">3D Flashcards Engine</button></li>
              <li><button onClick={() => onSelectPage('practice')} className="footer-link-btn">Micro Quiz Challenge</button></li>
              <li><button onClick={() => onSelectPage('home')} className="footer-link-btn">Word Bridge Simulator</button></li>
              <li><button onClick={() => onSelectPage('dashboard')} className="footer-link-btn">Spaced Repetition Schedule</button></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Stay Updated</h4>
            <p className="newsletter-desc">Get weekly vocabulary building tips and memory retention strategies.</p>
            <form className="newsletter-box" onSubmit={handleSubscribe}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="newsletter-input"
                aria-label="Newsletter email address"
              />
              <button type="submit" disabled={submitting} className="btn btn-primary btn-sub">
                {submitting ? '...' : 'Join'}
              </button>
            </form>
            {status.msg && (
              <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', fontWeight: 600, color: status.type === 'error' ? '#EF4444' : '#10B981' }}>
                {status.msg}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} VocabBridge Inc. All rights reserved.</p>
          <p className="footer-made-with">
            Crafted for EdTech Excellence <Heart size={14} className="text-purple" />
          </p>

          <button onClick={scrollToTop} className="scroll-top-btn" title="Back to top">
            <ArrowUp size={18} />
          </button>
        </div>

      </div>

      <style>{`
        .footer-section {
          background: #FFFFFF;
          padding: 5rem 0 2.5rem 0;
          border-top: 1px solid var(--border-color);
          position: relative;
        }

        .footer-cta-banner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 2.5rem 3rem;
          margin-bottom: 4rem;
          border: 1px solid var(--border-color);
          background: linear-gradient(135deg, #EFF6FF 0%, #F5F3FF 100%);
          box-shadow: var(--shadow-card);
          border-radius: var(--radius-card);
        }

        .cta-banner-title {
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.8rem;
          margin-bottom: 0.4rem;
          color: var(--text-primary);
        }

        .cta-banner-desc {
          font-family: var(--font-body);
          color: var(--text-secondary);
          font-size: 1rem;
        }

        .btn-cta {
          padding: 0.85rem 1.85rem;
          font-size: 0.95rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.25fr;
          gap: 3.5rem;
          padding-bottom: 3.5rem;
          border-bottom: 1px solid var(--border-color);
        }

        .footer-brand-col {
          display: flex;
          flex-direction: column;
        }

        .footer-tagline {
          font-family: var(--font-heading);
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--primary-blue);
          margin-bottom: 0.75rem;
        }

        .footer-copy-text {
          font-family: var(--font-body);
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .footer-heading {
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 1.05rem;
          color: var(--text-primary);
          margin-bottom: 1.25rem;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-link-btn {
          background: none;
          border: none;
          font-family: var(--font-body);
          color: var(--text-secondary);
          font-size: 0.9rem;
          cursor: pointer;
          padding: 0;
          text-align: left;
          transition: color var(--transition-fast);
        }

        .footer-link-btn:hover {
          color: var(--primary-blue);
        }

        .newsletter-desc {
          font-family: var(--font-body);
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 0.85rem;
        }

        .newsletter-box {
          display: flex;
          gap: 0.5rem;
        }

        .btn-sub {
          padding: 0.65rem 1.25rem;
          font-size: 0.875rem;
        }

        .footer-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 2.25rem;
          font-family: var(--font-body);
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .footer-made-with {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .scroll-top-btn {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #FFFFFF;
          border: 1px solid var(--border-color);
          color: var(--primary-blue);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all var(--transition-fast);
          box-shadow: var(--shadow-sm);
        }

        .scroll-top-btn:hover {
          background: var(--primary-blue);
          color: #FFFFFF;
          transform: translateY(-3px);
        }

        @media (max-width: 992px) {
          .footer-cta-banner {
            flex-direction: column;
            text-align: center;
            gap: 1.5rem;
          }
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 576px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  )
}
