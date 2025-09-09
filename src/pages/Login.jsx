import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { toast } from 'react-hot-toast';
import { useI18n } from '../context/I18nContext';
import { api } from '../services/api';
import { mapErrorMessage } from '../utils/errors';

export default function Login() {
  const { login } = useUser();
  const { t } = useI18n();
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
          toast.success(t('login.loggedIn'));
          navigate(from, { replace: true });
        } else {
          setError('Invalid response from server');
        }
      } else {
        if (!email.trim() || !code.trim()) return;
        const resp = await api.post('/api/v1/auth/login-email', { email: email.trim(), code: code.trim() });
        if (resp?.token && resp?.user) {
          login(resp.token, resp.user);
          toast.success(t('login.loggedIn'));
          navigate(from, { replace: true });
        } else {
          setError('Invalid response from server');
        }
      }
    } catch (err) {
      const raw = err?.detail || err?.message || 'Login failed';
      const msg = mapErrorMessage(raw, t);
      setError(msg);
      toast.error(msg);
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
      toast.success(t('toast.codeSent'));
    } catch (err) {
      const raw = err?.detail || err?.message || 'Failed to send code';
      const msg = mapErrorMessage(raw, t);
      setError(msg);
      toast.error(msg);
      if (raw.includes('发送过于频繁') || raw.includes('Too Many') || raw.includes('429')) {
        setSendWait((s) => (s > 0 ? s : 60));
      }
    }
  }

  return (
    <div className="login panel">
      <div className="auth-header">
        <h2>{t('login.title')}</h2>
        <p className="hint">{t('login.hint')}</p>
      </div>
      <div className="tabs">
        <div className={`tab ${mode==='password'?'active':''}`} onClick={() => setMode('password')}>{t('login.passwordLogin')}</div>
        <div className={`tab ${mode==='email'?'active':''}`} onClick={() => setMode('email')}>{t('login.emailLogin')}</div>
      </div>
      {mode === 'password' ? (
        <form className="form" onSubmit={handleSubmit}>
          <input
            name="username"
            id="login-username"
            autoComplete="username"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('login.username')}
          />
          <input
            type="password"
            name="password"
            id="login-password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t('login.password')}
          />
          <button className="btn" type="submit" disabled={!name.trim() || !password || loading}>{loading ? '...' : t('login.login')}</button>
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
              placeholder={t('login.email')}
            />
            <button className="btn" type="button" onClick={sendCode} disabled={!email.trim() || sendWait>0}>{sendWait>0? `${sendWait}s` : t('common.sendCode')}</button>
          </div>
          {sendWait > 0 && (
            <div className="hint" style={{ marginTop: 4 }}>
              {t('common.secondsRetry', { s: sendWait })}
            </div>
          )}
          <form className="form" onSubmit={handleSubmit}>
            <input
              name="one-time-code"
              id="login-otp"
              autoComplete="one-time-code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={t('common.verificationCode')}
            />
            <button className="btn" type="submit" disabled={!email.trim() || !code.trim() || loading}>{loading ? '...' : t('login.login')}</button>
          </form>
        </>
      )}
      {error && <div className="hint" style={{ color: '#f87171' }}>{error}</div>}
      {mode === 'email' && error && (error.includes('邮箱未注册') || error.includes('Email not registered')) && (
        <div className="hint" style={{ marginTop: 8 }}>
          {t('login.emailNotRegistered')}, <Link className="link" to={`/register?email=${encodeURIComponent(email.trim())}${nextParam ? `&next=${encodeURIComponent(nextParam)}` : ''}`}>{t('login.createOne')}</Link>
        </div>
      )}
      <div className="hint" style={{ marginTop: 8 }}>{t('login.noAccount')} <Link className="link" to={`/register${nextParam ? `?next=${encodeURIComponent(nextParam)}` : ''}`}>{t('login.createOne')}</Link></div>
    </div>
  );
}
