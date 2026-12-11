
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Icon({ name, size = 20 }) {
  const paths = {
    campus: (
      <>
        <path d="M3 10 12 3l9 7" />
        <path d="M5 9v12h14V9" />
        <path d="M9 21v-7h6v7" />
      </>
    ),
    mail: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </>
    ),
    lock: (
      <>
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </>
    ),
    eye: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),
    eyeOff: (
      <>
        <path d="m3 3 18 18" />
        <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
        <path d="M9.9 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a15 15 0 0 1-4 4.8" />
        <path d="M6.2 6.2A15 15 0 0 0 2 12s3.5 7 10 7c1 0 2-.2 2.9-.5" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    )
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}

export default function Login() {
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [resetLoading, setResetLoading] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    setMessage('')

    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }

    setLoading(true)

    try {
      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password
        })

      if (loginError) {
        setError(loginError.message)
        return
      }

      navigate('/dashboard')
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  async function handleForgotPassword() {
    setError('')
    setMessage('')

    if (!email.trim()) {
      setError('Please enter your email address first.')
      return
    }

    setResetLoading(true)

    try {
      const { error: resetError } =
        await supabase.auth.resetPasswordForEmail(
          email.trim()
        )

      if (resetError) {
        setError(resetError.message)
      } else {
        setMessage(
          'Password reset instructions have been sent to your email.'
        )
      }
    } catch {
      setError('Unable to send reset email. Please try again.')
    } finally {
      setResetLoading(false)
    }
  }

  return (
    <main className="login-page">

      {/* CAMPUS BACKGROUND */}
      <div className="login-background" />

      {/* DARK OVERLAY */}
      <div className="login-overlay" />

      <div className="login-content">

        {/* LEFT SIDE */}
        <section className="login-brand">

          {/* COLLEGE NAME - NO LOGO */}
          <div className="brand-logo">
            <div className="brand-text">
              <h2>Harsha Institute of Technology</h2>
              <span>Campus Lost &amp; Found</span>
            </div>
          </div>

          <div className="brand-message">

            <span className="campus-label">
              <span className="live-dot" />
              YOUR CAMPUS. YOUR COMMUNITY.
            </span>

            <h1>
              Lost something?
              <br />
              <span>Let's bring it home.</span>
            </h1>

            <p>
              A smarter campus community where lost belongings
              find their way back to their owners.
            </p>

            <div className="brand-features">
              <span>✦ Report lost items</span>
              <span>✦ Find belongings</span>
              <span>✦ Safe ownership verification</span>
            </div>

          </div>

          <div className="brand-footer">
            MADE FOR OUR CAMPUS COMMUNITY
          </div>

        </section>

        {/* RIGHT SIDE - LOGIN CARD */}
        <section className="login-form-section">

          <div className="login-card">

            <div className="card-top">

              <div className="card-icon">
                <Icon name="campus" size={25} />
              </div>

              <span className="card-tag">
                CAMPUS COMMUNITY
              </span>

            </div>

            <h2>Welcome Back!</h2>

            <p className="card-description">
              Sign in to reconnect with your belongings.
            </p>

            <form onSubmit={handleLogin}>

              <label htmlFor="email">
                Email Address
              </label>

              <div className="input-wrapper">

                <Icon name="mail" size={19} />

                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@harshainstitute.edu"
                  required
                />

              </div>

              <label htmlFor="password">
                Password
              </label>

              <div className="input-wrapper">

                <Icon name="lock" size={19} />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword((current) => !current)
                  }
                  aria-label={
                    showPassword ? 'Hide password' : 'Show password'
                  }
                >
                  <Icon
                    name={showPassword ? 'eyeOff' : 'eye'}
                  />
                </button>

              </div>

              <div className="form-options">

                <span className="secure-label">
                  <span className="secure-dot" />
                  Secure campus access
                </span>

                <button
                  type="button"
                  className="forgot-button"
                  onClick={handleForgotPassword}
                  disabled={resetLoading}
                >
                  {resetLoading ? 'Sending...' : 'Forgot password?'}
                </button>

              </div>

              {error && (
                <div className="login-error" role="alert">
                  {error}
                </div>
              )}

              {message && (
                <div className="login-success" role="status">
                  {message}
                </div>
              )}

              <button
                type="submit"
                className="login-button"
                disabled={loading}
              >
                {loading ? 'Signing in...' : 'Sign In'}

                {!loading && (
                  <Icon name="arrow" size={19} />
                )}
              </button>

            </form>

            <div className="card-bottom">
              <span>HARSHA CAMPUS</span>
              <span>LOST &amp; FOUND PORTAL</span>
            </div>

          </div>

        </section>

      </div>

      {/* PAGE STYLES */}
      <style>{`

        * {
          box-sizing: border-box;
        }

        .login-page {
          min-height: 100vh;
          min-height: 100svh;
          width: 100%;
          position: relative;
          display: flex;
          align-items: center;
          overflow-x: hidden;
          background: #202438;
          font-family: Arial, sans-serif;
          color: #fff8f0;
          isolation: isolate;
        }

        /* BACKGROUND IMAGE */

        .login-background {
          position: absolute;
          inset: 0;
          z-index: 0;
          background-image: url('/campus.jpg');
          background-size: cover;
          background-position: center center;
          background-repeat: no-repeat;
        }

        /* DARK OVERLAY */

        .login-overlay {
          position: absolute;
          inset: 0;
          z-index: 1;
          background: linear-gradient(
            90deg,
            rgba(20, 26, 42, 0.68) 0%,
            rgba(20, 26, 42, 0.48) 52%,
            rgba(20, 26, 42, 0.38) 100%
          );
        }

        /* MAIN CONTENT */

        .login-content {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 1450px;
          margin: auto;
          padding: 55px 6%;
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 65px;
          align-items: center;
        }

        /* LEFT BRANDING */

        .login-brand {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 550px;
          min-width: 0;
        }

        .brand-text h2 {
          font-size: 19px;
          margin: 0 0 6px;
          font-weight: 700;
          color: white;
        }

        .brand-text span {
          color: #ffb23f;
          font-size: 14px;
          font-weight: 600;
        }

        /* BRAND MESSAGE */

        .brand-message {
          margin-top: 65px;
        }

        .campus-label {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 10px 16px;
          border: 1px solid rgba(255,255,255,.3);
          background: rgba(255,255,255,.09);
          border-radius: 30px;
          font-size: 11px;
          letter-spacing: 1.5px;
          font-weight: 700;
        }

        .live-dot {
          height: 8px;
          width: 8px;
          border-radius: 50%;
          background: #20b69c;
        }

        .brand-message h1 {
          font-size: clamp(42px, 5vw, 68px);
          line-height: 1.1;
          letter-spacing: -2px;
          margin: 27px 0 22px;
          font-family: Georgia, serif;
          font-weight: 700;
        }

        .brand-message h1 span {
          color: #ffb23f;
        }

        .brand-message p {
          max-width: 510px;
          font-size: 17px;
          line-height: 1.8;
          color: rgba(255,248,240,.9);
        }

        .brand-features {
          display: flex;
          flex-wrap: wrap;
          gap: 17px;
          margin-top: 32px;
          font-size: 12px;
          color: #ffcf87;
        }

        .brand-footer {
          font-size: 10px;
          letter-spacing: 2px;
          color: rgba(255,255,255,.7);
        }

        /* LOGIN CARD SECTION */

        .login-form-section {
          display: flex;
          justify-content: center;
          width: 100%;
          min-width: 0;
        }

        .login-card {
          width: 100%;
          max-width: 450px;
          padding: 40px;
          background: #fffaf3;
          color: #202438;
          border: 1px solid rgba(255,255,255,.7);
          border-radius: 23px;
          box-shadow: 0 25px 80px rgba(0,0,0,.3);
        }

        .card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 28px;
        }

        .card-icon {
          width: 49px;
          height: 49px;
          border-radius: 13px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #925f00;
          background: #fff0d7;
        }

        .card-tag {
          background: #fff0d7;
          color: #925f00;
          border-radius: 20px;
          padding: 9px 13px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1px;
        }

        .login-card h2 {
          font-family: Georgia, serif;
          font-size: 33px;
          margin: 0 0 10px;
        }

        .card-description {
          color: #77716a;
          font-size: 14px;
          margin: 0 0 32px;
          line-height: 1.6;
        }

        .login-card form {
          display: flex;
          flex-direction: column;
        }

        .login-card form > label {
          font-size: 13px;
          font-weight: 700;
          margin-bottom: 9px;
          color: #34312d;
        }

        /* INPUT FIELDS */

        .input-wrapper {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 53px;
          padding: 0 15px;
          margin-bottom: 23px;
          border: 1px solid #e6d9c7;
          background: #fff;
          border-radius: 10px;
          color: #96703a;
          transition: .2s;
        }

        .input-wrapper:focus-within {
          border-color: #d49427;
          box-shadow: 0 0 0 3px rgba(255,178,63,.18);
        }

        .input-wrapper input {
          flex: 1;
          min-width: 0;
          width: 100%;
          border: none;
          outline: none;
          background: transparent;
          color: #202438;
          font-size: 14px;
        }

        .input-wrapper input::placeholder {
          color: #aaa39a;
        }

        /* PASSWORD TOGGLE */

        .password-toggle {
          flex: 0 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          background: transparent;
          color: #827766;
          cursor: pointer;
          padding: 5px;
        }

        /* FORM OPTIONS */

        .form-options {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin: 0 0 25px;
        }

        .secure-label {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 11px;
          color: #77716a;
        }

        .secure-dot {
          height: 7px;
          width: 7px;
          background: #20b69c;
          border-radius: 50%;
        }

        .forgot-button {
          border: none;
          background: transparent;
          color: #925f00;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
        }

        .forgot-button:hover {
          text-decoration: underline;
        }

        .forgot-button:disabled {
          opacity: .6;
          cursor: not-allowed;
        }

        /* SIGN IN BUTTON */

        .login-button {
          width: 100%;
          min-height: 54px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          background: #925f00;
          color: white;
          border: none;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: .2s;
        }

        .login-button:hover:not(:disabled) {
          background: #744900;
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(146,95,0,.2);
        }

        .login-button:disabled {
          opacity: .65;
          cursor: not-allowed;
          transform: none;
        }

        /* ERROR AND SUCCESS MESSAGES */

        .login-error,
        .login-success {
          padding: 12px;
          margin-bottom: 17px;
          border-radius: 8px;
          font-size: 12px;
          line-height: 1.5;
        }

        .login-error {
          background: #fff0ee;
          color: #b42318;
          border: 1px solid #ffd2cc;
        }

        .login-success {
          background: #e8f7f0;
          color: #176b4d;
          border: 1px solid #bce6d2;
        }

        /* CARD FOOTER */

        .card-bottom {
          display: flex;
          justify-content: space-between;
          gap: 10px;
          margin-top: 30px;
          padding-top: 19px;
          border-top: 1px solid #eee5d9;
          font-size: 9px;
          letter-spacing: 1px;
          color: #a49a8c;
          font-weight: 700;
        }

        /* TABLET */

        @media (max-width: 900px) {
          .login-content {
            grid-template-columns: 1fr;
            gap: 40px;
            padding: 45px 7%;
          }

          .login-brand {
            min-height: auto;
          }

          .brand-message {
            margin-top: 45px;
          }

          .brand-footer {
            display: none;
          }

          .login-form-section {
            justify-content: flex-start;
          }

          .login-card {
            max-width: 100%;
          }
        }

        /* MOBILE */

        @media (max-width: 500px) {
          .login-content {
            padding: 30px 18px;
            gap: 35px;
          }

          .brand-text h2 {
            font-size: 15px;
          }

          .brand-message h1 {
            font-size: 40px;
            letter-spacing: -1px;
          }

          .brand-message p {
            font-size: 14px;
          }

          .brand-features {
            flex-direction: column;
            gap: 10px;
          }

          .login-card {
            padding: 27px 21px;
            border-radius: 17px;
          }

          .login-card h2 {
            font-size: 29px;
          }

          .card-bottom {
            font-size: 8px;
          }
        }

      `}</style>

    </main>
  )
}
