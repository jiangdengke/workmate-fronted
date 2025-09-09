export function mapErrorMessage(raw, t) {
  const msg = String(raw || '').trim();
  if (!msg) return t('errors.unknown');

  // Normalize common backend messages in zh/en
  const pairs = [
    { k: ['发送过于频繁', 'Too Many', '429'], v: 'errors.tooMany' },
    { k: ['邮箱未注册', 'Email not registered'], v: 'errors.emailNotRegistered' },
    { k: ['验证码无效', 'code invalid'], v: 'errors.codeInvalid' },
    { k: ['验证码已过期', 'code expired'], v: 'errors.codeExpired' },
    { k: ['验证码错误', 'code incorrect'], v: 'errors.codeWrong' },
    { k: ['用户名已存在', 'already exists'], v: 'errors.userExists' },
    { k: ['用户不存在', 'not found'], v: 'errors.userNotFound' },
    { k: ['用户名或密码错误', 'Bad credentials', 'incorrect username or password'], v: 'errors.badCredentials' },
    { k: ['Registration failed'], v: 'errors.registrationFailed' },
    { k: ['Login failed'], v: 'errors.loginFailed' },
    { k: ['Failed to send code'], v: 'errors.sendCodeFailed' },
    { k: ['NetworkError', 'Failed to fetch', 'TypeError: fetch'], v: 'errors.network' },
  ];
  for (const p of pairs) {
    if (p.k.some((s) => msg.includes(s))) return t(p.v);
  }
  return msg; // fallback to original if no mapping
}

