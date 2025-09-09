import React, { createContext, useContext, useMemo, useState } from 'react';

const UserContext = createContext(null);

export function UserProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('authToken') || '');
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('authUser') || 'null'); } catch { return null; }
  });

  const value = useMemo(() => ({
    token,
    user,
    userName: user?.userName || '',
    isLoggedIn: !!token,
    login: (newToken, newUser) => {
      setToken(newToken);
      setUser(newUser);
      localStorage.setItem('authToken', newToken || '');
      localStorage.setItem('authUser', JSON.stringify(newUser || null));
    },
    logout: () => {
      setToken('');
      setUser(null);
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
    },
  }), [token, user]);

  return (
    <UserContext.Provider value={value}>{children}</UserContext.Provider>
  );
}

export function useUser() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser must be used within UserProvider');
  return ctx;
}
