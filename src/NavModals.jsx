import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import './NavModals.css'
import { cancelScrollMomentum } from './smoothScroll'

function Panel({ mobile, onClose, children }) {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  useLayoutEffect(() => {
    cancelScrollMomentum()
    const dialog = ref.current
    const root = document.documentElement
    const overflow = root.style.overflow
    root.style.overflow = 'hidden'
    dialog.showModal()
    if (!mobile) dialog.querySelector('input')?.focus({ preventScroll: true })
    const viewport = window.visualViewport
    function resize() {
      if (!viewport) return
      dialog.style.height = viewport.height + 'px'
      dialog.style.top = viewport.offsetTop + 'px'
    }
    resize()
    viewport?.addEventListener('resize', resize)
    viewport?.addEventListener('scroll', resize)
    return () => {
      viewport?.removeEventListener('resize', resize)
      viewport?.removeEventListener('scroll', resize)
      root.style.overflow = overflow
      dialog.close()
    }
  }, [mobile])

  const offset = mobile ? { y: 64 } : { x: 64 }
  return <motion.dialog ref={ref} className="pg-dialog" aria-labelledby="pg-dialog-title"
    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    transition={{ duration: reduce ? 0 : .22 }}
    onCancel={e => { e.preventDefault(); onClose() }}
    onClick={e => { if (e.target === e.currentTarget) onClose() }}>
    <motion.div className="pg-panel" initial={offset} animate={{ x: 0, y: 0 }} exit={offset}
      transition={{ duration: reduce ? 0 : .35, ease: [.2, .8, .25, 1] }}>
      <button type="button" className="pg-close" aria-label="Close" onClick={onClose}>
        <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 3l12 12M15 3 3 15" /></svg>
      </button>
      {children}
    </motion.div>
  </motion.dialog>
}

async function authRequest(endpoint, data = {}) {
  const response = await fetch('/api/auth/' + endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(result.error || 'Could not complete the request. Please try again.')
    error.code = result.code
    throw error
  }
  return result
}

export function ProfileMenu({ account, onProfile, onAccount }) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const root = useRef(null)
  const trigger = useRef(null)
  useEffect(() => {
    if (!open) return
    const dismiss = event => { if (!root.current?.contains(event.target)) setOpen(false) }
    document.addEventListener('pointerdown', dismiss)
    return () => document.removeEventListener('pointerdown', dismiss)
  }, [open])

  async function logout() {
    setBusy(true)
    setError('')
    try {
      await authRequest('logout')
      onAccount(null)
    } catch (reason) {
      setError(reason.message)
    } finally {
      setBusy(false)
    }
  }

  return <div className="pg-profile" ref={root} onKeyDown={event => {
    if (event.key === 'Escape') { setOpen(false); trigger.current?.focus() }
  }} onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
  }}>
    <button className="pg-signup pg-profile-trigger" type="button" ref={trigger} aria-expanded={open}
      aria-controls={open ? 'pg-profile-options' : undefined} onClick={() => setOpen(value => !value)}>
      <svg width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" fill="none" aria-hidden="true">
        <circle cx="12" cy="8" r="3.5" /><path d="M4.5 21v-2a5 5 0 0 1 5-5h5a5 5 0 0 1 5 5v2" />
      </svg>
      <span>{account.fullName.trim().split(/\s+/)[0]}</span>
    </button>
    {open && <div className="pg-profile-options" id="pg-profile-options">
      <button type="button" onClick={() => { trigger.current?.focus(); setOpen(false); onProfile() }}>My Profile</button>
      <button type="button" disabled={busy} onClick={logout}>{busy ? 'Signing out…' : 'Logout'}</button>
      {error && <p role="alert">{error}</p>}
    </div>}
  </div>
}

export function AuthModal({ account, onAccount, ...panel }) {
  const [signup, setSignup] = useState(true)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [notice, setNotice] = useState('')
  const [challenge, setChallenge] = useState('')
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [resendAt, setResendAt] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (!resendAt) return
    const tick = () => setSeconds(Math.max(0, Math.ceil((resendAt - Date.now()) / 1000)))
    const interval = setInterval(tick, 1000)
    return () => clearInterval(interval)
  }, [resendAt])

  async function perform(endpoint, request, onSuccess) {
    setBusy(true)
    setNotice('')
    try {
      onSuccess(await authRequest(endpoint, request))
    } catch (error) {
      if (error.code === 'account_missing') {
        setSignup(true)
        setChallenge('')
      }
      setNotice(error.message)
    } finally {
      setBusy(false)
    }
  }

  function send() {
    perform('send-otp', { mode: signup ? 'signup' : 'signin', phone: '+91' + phone,
      ...(signup && { fullName: name.trim() }) }, result => {
      setCode('')
      setSeconds(result.resendAfter)
      setResendAt(Date.now() + result.resendAfter * 1000)
      setChallenge(result.challengeId)
    })
  }

  function submit(e) {
    e.preventDefault()
    if (busy) return
    if (challenge) {
      if (!/^\d{6}$/.test(code)) {
        setNotice('Enter the six-digit WhatsApp code.')
        return
      }
      perform('verify-otp', { challengeId: challenge, code }, result => {
        setChallenge('')
        setCode('')
        setName('')
        setPhone('')
        onAccount(result.account)
      })
      return
    }
    if (signup && !/\p{L}/u.test(name)) {
      setNotice('Enter your full name.')
      e.currentTarget.elements.fullName.focus()
      return
    }
    if (!/^[6-9]\d{9}$/.test(phone)) {
      setNotice('Enter a valid 10-digit Indian mobile number.')
      e.currentTarget.elements.mobile.focus()
      return
    }
    send()
  }
  if (account) return <Panel {...panel}>
    <h2 id="pg-dialog-title">My Profile</h2>
    <dl className="pg-profile-details">
      <dt>Full name</dt><dd>{account.fullName}</dd>
      <dt>Verified mobile number</dt><dd>{account.phone}</dd>
    </dl>
  </Panel>
  if (challenge) return <Panel {...panel}>
    <motion.form initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduce ? 0 : .24 }} onSubmit={submit}>
      <h2 id="pg-dialog-title">Verify your number</h2>
      <p>Enter the six-digit code sent to +91 {phone} on WhatsApp. The code expires in five minutes.</p>
      <label>WhatsApp code
        <span className="pg-field"><input autoFocus inputMode="numeric" autoComplete="one-time-code" placeholder="Enter six-digit code"
          value={code} onChange={e => { setCode(e.target.value.replace(/\D/g, '').slice(0, 6)); setNotice('') }} /></span>
      </label>
      {notice && <div className="pg-notice" role="alert">{notice}</div>}
      <button className="pg-submit" type="submit" disabled={busy}>{busy ? 'Please wait…' : 'Verify Code'}</button>
      <div className="pg-switch">
        <button type="button" disabled={busy} onClick={() => { setChallenge(''); setCode(''); setNotice('') }}>Change number</button>
        <button type="button" disabled={busy || seconds > 0} onClick={send}>{seconds ? 'Resend in ' + seconds + 's' : 'Resend code'}</button>
      </div>
    </motion.form>
  </Panel>
  return <Panel {...panel}>
    <motion.form key={String(signup)} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : .24 }} onSubmit={submit} onChange={() => setNotice('')}>
      <h2 id="pg-dialog-title">{signup ? 'Create an account' : 'Welcome back'}</h2>
      {signup && <p>Save your favourite properties and get updates on new launches.</p>}
      {signup && <label>Full Name
        <span className="pg-field"><input name="fullName" maxLength={100} autoComplete="name" placeholder="Enter your name"
          value={name} onChange={e => setName(e.target.value)} /></span>
      </label>}
      <label>Mobile Number
        <span className="pg-field"><span>+91</span>
          <input type="tel" name="mobile" inputMode="numeric" autoComplete="tel-national" placeholder="Enter 10-digit mobile number"
            value={phone} onChange={e => setPhone(e.target.value.replace(/[\s()-]/g, '').replace(/^\+91/, '').replace(/\D/g, ''))} />
        </span>
      </label>
      {notice && <div className="pg-notice" role="alert">{notice}</div>}
      <p className="pg-auth-consent">By continuing, you agree to receive a verification code on WhatsApp.</p>
      <button className="pg-submit" type="submit" disabled={busy}>{busy ? 'Sending…' : 'Send OTP on WhatsApp'} <span aria-hidden="true">→</span></button>
      <div className="pg-switch">{signup ? 'Already have an account?' : 'New to Property Gallery?'}{' '}
        <button type="button" disabled={busy} onClick={() => { setNotice(''); setSignup(!signup) }}>{signup ? 'Sign In' : 'Sign Up'}</button>
      </div>
    </motion.form>
  </Panel>
}

