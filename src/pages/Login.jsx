import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { api } from '../services/api';

export default function Login() {
  const { login } = useUser();
  const [mode, setMode] = useState('password'); // 'password' | 'email'
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [sendWait, setSendWait] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();
  const nextParam = new URLSearchParams(location.search).get('next');
  const from = nextParam || location.state?.from?.pathname || '/todos';

  useEffect(() => {
    if (sendWait <= 0) return;
    const t = setTimeout(() => setSendWait((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [sendWait]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      setLoading(true);
      if (mode === 'password') {
        if (!name.trim() || !password) return;
        const resp = await api.post('/api/v1/auth/login', { userName: name.trim(), password });
        if (resp?.token && resp?.user) {
          login(resp.token, resp.user);
          navigate(from, { replace: true });
        } else {
          setError('Invalid response from server');
        }
      } else {
        if (!email.trim() || !code.trim()) return;
        // Requires backend support
        const resp = await api.post('/api/v1/auth/login-email', { email: email.trim(), code: code.trim() });
        if (resp?.token && resp?.user) {
          login(resp.token, resp.user);
          navigate(from, { replace: true });
        } else {
          setError('Invalid response from server');
        }
      }
    } catch (err) {
      setError('Login failed');
    } finally {
      setLoading(false);
    }
  }

  async function sendCode() {
    // eslint-disable-next-line no-console
    console.log('[send-code] click', { page: 'login', email: (email || '').trim() });
    setError('');
    if (!email.trim()) return;
    try {
      await api.post('/api/v1/auth/email/code', { email: email.trim(), purpose: 'login' });
      setSendWait(60);
    } catch (err) {
      setError(err?.detail || err?.message || 'Failed to send code');
    }
  }

  return (
    <div className="login panel">
      <div className="auth-header">
        <h2>Welcome Back</h2>
        <p className="hint">Sign in with password or email code.</p>
      </div>
      <div className="tabs">
        <div className={`tab ${mode==='password'?'active':''}`} onClick={() => setMode('password')}>Password Login</div>
        <div className={`tab ${mode==='email'?'active':''}`} onClick={() => setMode('email')}>Email Code Login</div>
      </div>
      {mode === 'password' ? (
        <form className="form" onSubmit={handleSubmit}>
          <input
            name="username"
            id="login-username"
            autoComplete="username"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Username"
          />
          <input
            type="password"
            name="password"
            id="login-password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
          />
          <button className="btn" type="submit" disabled={!name.trim() || !password || loading}>{loading ? '...' : 'Login'}</button>
        </form>
      ) : (
        <>
          <div className="form">
            <input
              type="email"
              name="email"
              id="login-email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email (QQ email supported)"
            />
            <button className="btn" type="button" onClick={sendCode} disabled={!email.trim() || sendWait>0}>{sendWait>0? `${sendWait}s` : 'Send Code'}</button>
          </div>
          <form className="form" onSubmit={handleSubmit}>
            <input
              name="one-time-code"
              id="login-otp"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Verification Code"
            />
            <button className="btn" type="submit" disabled={!email.trim() || !code.trim() || loading}>{loading ? '...' : 'Login'}</button>
          </form>
        </>
      )}
      {error && <div className="hint" style={{ color: '#f87171' }}>{error}</div>}
      <div className="hint" style={{ marginTop: 8 }}>No account? <Link className="link" to={`/register${nextParam ? `?next=${encodeURIComponent(nextParam)}` : ''}`}>Create one</Link></div>
    </div>
  );
}
