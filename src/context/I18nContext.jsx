import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const I18nCtx = createContext(null);

const DICT = {
  en: {
    'nav.todos': 'Todos',
    'nav.notes': 'Notes',
    'nav.reminders': 'Reminders',
    'common.login': 'Login',
    'common.logout': 'Logout',
    'common.loading': 'Loading...',
    'common.noItems': 'No items',
    'common.filter': 'Filter:',
    'common.all': 'All',
    'common.open': 'Open',
    'common.done': 'Done',
    'common.status': 'Status:',
    'common.delete': 'Delete',
    'common.sendCode': 'Send Code',
    'common.verificationCode': 'Verification Code',
    'common.secondsRetry': 'Please try later ({s}s)',

    'login.title': 'Welcome Back',
    'login.hint': 'Sign in with password or email code.',
    'login.passwordLogin': 'Password Login',
    'login.emailLogin': 'Email Code Login',
    'login.username': 'Username',
    'login.password': 'Password',
    'login.email': 'Email (QQ email supported)',
    'login.login': 'Login',
    'login.noAccount': 'No account?',
    'login.createOne': 'Create one',
    'login.loggedIn': 'Logged in',
    'login.emailNotRegistered': 'Email not registered',

    'register.title': 'Create Account',
    'register.hint': 'Username + password, with email verification.',
    'register.username': 'Username',
    'register.password': 'Password',
    'register.confirm': 'Confirm Password',
    'register.displayName': 'Display Name (optional)',
    'register.email': 'Email (QQ email)',
    'register.create': 'Create Account',
    'register.haveAccount': 'Already have an account?',
    'register.login': 'Login',
    'register.accountCreated': 'Account created',
    'register.passwordMismatch': 'Passwords do not match',

    'todos.title': 'Todos',
    'todos.addPlaceholder': 'New todo title',
    'todos.addButton': 'Add Todo',
    'todos.added': 'Todo added',
    'todos.completed': 'Todo completed',
    'todos.reopened': 'Todo reopened',
    'todos.deleted': 'Todo deleted',
    'todos.deleteConfirm': 'Delete this todo?',

    'reminders.title': 'Reminders',
    'reminders.textPlaceholder': 'Reminder text',
    'reminders.add': 'Add Reminder',
    'reminders.added': 'Reminder added',
    'reminders.deleted': 'Reminder deleted',
    'reminders.deleteConfirm': 'Delete this reminder?',
    'reminders.upcoming': 'Upcoming',
    'reminders.due': 'Due',
    'reminders.sent': 'Sent',

    'toast.codeSent': 'Verification code sent',
    'date.today': 'Today',
    'date.clear': 'Clear',
    'date.set': 'Set',

    // Notes
    'notes.title': 'Notes',
    'notes.addPlaceholder': 'Note text',
    'notes.addButton': 'Add Note',
    'notes.added': 'Note added',
    'notes.deleted': 'Note deleted',
    'notes.deleteConfirm': 'Delete this note?',
    'notes.export': 'Export .md',
    'notes.preview': 'Preview',

    // Errors/messages mapping
    'errors.tooMany': 'Too many requests. Please try again later.',
    'errors.emailNotRegistered': 'Email not registered',
    'errors.codeInvalid': 'Verification code is invalid',
    'errors.codeExpired': 'Verification code has expired',
    'errors.codeWrong': 'Verification code is incorrect',
    'errors.userExists': 'Username already exists',
    'errors.userNotFound': 'User not found',
    'errors.badCredentials': 'Incorrect username or password',
    'errors.registrationFailed': 'Registration failed',
    'errors.loginFailed': 'Login failed',
    'errors.sendCodeFailed': 'Failed to send code',
    'errors.network': 'Network error',
    'errors.unknown': 'Unknown error',
  },
  zh: {
    'nav.todos': '待办',
    'nav.notes': '笔记',
    'nav.reminders': '提醒',
    'common.login': '登录',
    'common.logout': '退出登录',
    'common.loading': '加载中...',
    'common.noItems': '暂无数据',
    'common.filter': '筛选：',
    'common.all': '全部',
    'common.open': '未完成',
    'common.done': '已完成',
    'common.status': '状态：',
    'common.delete': '删除',
    'common.sendCode': '发送验证码',
    'common.verificationCode': '验证码',
    'common.secondsRetry': '请稍后再试（{s}s）',

    'login.title': '欢迎回来',
    'login.hint': '使用密码或邮箱验证码登录。',
    'login.passwordLogin': '密码登录',
    'login.emailLogin': '邮箱验证码登录',
    'login.username': '用户名',
    'login.password': '密码',
    'login.email': '邮箱（支持 QQ 邮箱）',
    'login.login': '登录',
    'login.noAccount': '没有账号？',
    'login.createOne': '去注册',
    'login.loggedIn': '登录成功',
    'login.emailNotRegistered': '该邮箱未注册',

    'register.title': '创建账户',
    'register.hint': '用户名 + 密码，邮箱验证码验证。',
    'register.username': '用户名',
    'register.password': '密码',
    'register.confirm': '确认密码',
    'register.displayName': '显示名（可选）',
    'register.email': '邮箱（QQ 邮箱）',
    'register.create': '创建账户',
    'register.haveAccount': '已经有账号？',
    'register.login': '登录',
    'register.accountCreated': '账号已创建',
    'register.passwordMismatch': '两次输入的密码不一致',

    'todos.title': '待办',
    'todos.addPlaceholder': '新待办标题',
    'todos.addButton': '添加待办',
    'todos.added': '已添加待办',
    'todos.completed': '已完成待办',
    'todos.reopened': '已重新打开待办',
    'todos.deleted': '已删除待办',
    'todos.deleteConfirm': '要删除这个待办吗？',

    'reminders.title': '提醒',
    'reminders.textPlaceholder': '提醒内容',
    'reminders.add': '添加提醒',
    'reminders.added': '已添加提醒',
    'reminders.deleted': '已删除提醒',
    'reminders.deleteConfirm': '要删除这个提醒吗？',
    'reminders.upcoming': '即将到来',
    'reminders.due': '到期',
    'reminders.sent': '已发送',

    'toast.codeSent': '验证码已发送',
    'date.today': '今天',
    'date.clear': '清除',
    'date.set': '确定',

    // Notes
    'notes.title': '笔记',
    'notes.addPlaceholder': '笔记内容',
    'notes.addButton': '添加笔记',
    'notes.added': '已添加笔记',
    'notes.deleted': '已删除笔记',
    'notes.deleteConfirm': '要删除这个笔记吗？',
    'notes.export': '导出 .md',
    'notes.preview': '预览',

    // Errors/messages mapping
    'errors.tooMany': '发送过于频繁，请稍后再试',
    'errors.emailNotRegistered': '该邮箱未注册',
    'errors.codeInvalid': '验证码无效',
    'errors.codeExpired': '验证码已过期',
    'errors.codeWrong': '验证码错误',
    'errors.userExists': '用户名已存在',
    'errors.userNotFound': '用户不存在',
    'errors.badCredentials': '用户名或密码错误',
    'errors.registrationFailed': '注册失败',
    'errors.loginFailed': '登录失败',
    'errors.sendCodeFailed': '验证码发送失败',
    'errors.network': '网络错误',
    'errors.unknown': '未知错误',
  },
};

export function I18nProvider({ children }) {
  const [locale, setLocale] = useState(() => {
    try {
      return localStorage.getItem('locale') || (navigator.language || 'en').startsWith('zh') ? 'zh' : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    try { localStorage.setItem('locale', locale); } catch {}
  }, [locale]);

  const t = (key, vars) => {
    const dict = DICT[locale] || {};
    const str = dict[key] || DICT.en[key] || key;
    if (!vars) return str;
    return Object.entries(vars).reduce((s, [k, v]) => s.replaceAll(`{${k}}`, String(v)), str);
  };

  const value = useMemo(() => ({ locale, setLocale, t }), [locale]);
  return <I18nCtx.Provider value={value}>{children}</I18nCtx.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
