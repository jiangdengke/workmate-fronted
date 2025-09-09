// Prefer absolute Vite env base; ignore relative values to keep dev proxy working.
const RAW_BASE = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_API_BASE_URL) || '';
const ABS_BASE = /^https?:\/\//.test(String(RAW_BASE || '')) ? String(RAW_BASE) : '';

async function request(path, { method = 'GET', params, body } = {}) {
  // Build URL robustly: only use absolute base; otherwise resolve against window origin
  let url;
  try {
    if (ABS_BASE) {
      const base = ABS_BASE.replace(/\/$/, '');
      url = new URL(base + path);
    } else {
      url = new URL(path, window.location.origin);
    }
  } catch (e) {
    // Fallback to relative resolution if anything goes wrong
    url = new URL(path, window.location.origin);
  }
  if (params) {
    Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== null && v !== '')
      .forEach(([k, v]) => url.searchParams.set(k, v));
  }

  const init = { method, headers: {} };
  // Debug: print full URL when sending email code for easier proxy checks
  try {
    if (typeof path === 'string' && path.startsWith('/api/v1/auth/email/code')) {
      // eslint-disable-next-line no-console
      console.log('[send-code] request:', method, url.toString(), {
        base: ABS_BASE || '(window.origin)',
        path,
      });
    }
  } catch {}
  // Attach JWT if present
  try {
    const token = localStorage.getItem('authToken');
    if (token) init.headers['Authorization'] = `Bearer ${token}`;
  } catch {}
  if (body !== undefined) {
    init.headers['Content-Type'] = 'application/json';
    init.body = JSON.stringify(body);
  }

  const res = await fetch(url.toString(), init);
  if (!res.ok) {
    // Try to extract useful error body
    const ctErr = res.headers.get('content-type') || '';
    let detail = '';
    if (ctErr.includes('application/json')) {
      try {
        const payload = await res.json();
        detail = payload?.message || payload?.error || JSON.stringify(payload);
      } catch {
        detail = '';
      }
    } else {
      detail = await res.text().catch(() => '');
    }
    const msg = `HTTP ${res.status} ${res.statusText}${detail ? ' - ' + detail : ''}`;
    const err = new Error(msg);
    err.status = res.status;
    err.detail = detail;
    if (res.status === 401) {
      try {
        localStorage.removeItem('authToken');
        localStorage.removeItem('authUser');
      } catch {}
      // Redirect to login preserving current path
      const loc = typeof window !== 'undefined' ? window.location : null;
      if (loc && !loc.pathname.startsWith('/login')) {
        const search = encodeURIComponent(loc.pathname + loc.search);
        loc.assign(`/login?next=${search}`);
      }
    }
    throw err;
  }
  const ct = res.headers.get('content-type') || '';
  if (res.status === 204 || !ct.includes('application/json')) return null;
  return res.json();
}

export const api = {
  get: (path, options) => request(path, { ...options, method: 'GET' }),
  post: (path, body, options) => request(path, { ...options, method: 'POST', body }),
  patch: (path, body, options) => request(path, { ...options, method: 'PATCH', body }),
  del: (path, options) => request(path, { ...options, method: 'DELETE' }),
};
