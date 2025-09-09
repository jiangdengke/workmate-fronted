import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { useUser } from '../context/UserContext';

export default function Register() {
  const { login } = useUser();
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [code, setCode] = useState('');
  const [sendWait, setSendWait] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const next = new URLSearchParams(location.search).get('next') || '/todos';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (!userName.trim() || !password || password !== confirm || !email.trim() || !code.trim()) {
      setError('Please fill all fields and confirm password.');
      return;
    }
    try {
      setLoading(true);
      const body = { userName: userName.trim(), password, displayName: displayName || undefined, email: email || undefined, code };
      const resp = await api.post('/api/v1/auth/register', body);
      if (resp?.token && resp?.user) {
        login(resp.token, resp.user);
        navigate(next, { replace: true });
      } else {
        setError('Invalid response from server');
      }
    } catch {
      setError('Registration failed');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (sendWait <= 0) return;
    const t = setTimeout(() => setSendWait((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [sendWait]);

  async function sendCode() {
    // eslint-disable-next-line no-console
    console.log('[send-code] click', { page: 'register', email: (email || '').trim() });
    setError('');
    if (!email.trim()) return;
    try {
      await api.post('/api/v1/auth/email/code', { email: email.trim(), purpose: 'register' });
      setSendWait(60);
    } catch (err) {
      setError(err?.detail || err?.message || 'Failed to send code');
    }
  }

  return (
    <div className="login panel">
      <div className="auth-header">
        <h2>Create Account</h2>
        <p className="hint">Username + password, with email verification.</p>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <input
          name="username"
          id="reg-username"
          autoComplete="username"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Username"
        />
        <input
          type="password"
          name="new-password"
          id="reg-password"
          autoComplete="new-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <input
          type="password"
          name="confirm-password"
          id="reg-confirm"
          autoComplete="new-password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Confirm Password"
        />
      </form>
      <div className="form">
        <input
          name="nickname"
          id="reg-nickname"
          autoComplete="nickname"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          placeholder="Display Name (optional)"
        />
      </div>
      <div className="form">
        <input
          type="email"
          name="email"
          id="reg-email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email (QQ email)"
        />
        <button className="btn" type="button" onClick={sendCode} disabled={!email.trim() || sendWait>0}>{sendWait>0? `${sendWait}s` : 'Send Code'}</button>
      </div>
      <form className="form" onSubmit={handleSubmit}>
        <input
          name="one-time-code"
          id="reg-otp"
          autoComplete="one-time-code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Verification Code"
        />
        <button className="btn" type="submit" disabled={!userName.trim() || !password || password !== confirm || !email.trim() || !code.trim() || loading}>{loading ? '...' : 'Create Account'}</button>
      </form>
      {error && <div className="hint" style={{ color: '#f87171' }}>{error}</div>}
      <div className="hint" style={{ marginTop: 8 }}>Already have an account? <Link className="link" to="/login">Login</Link></div>
    </div>
  );
}
