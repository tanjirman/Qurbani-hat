'use client';
import { createContext, useState, useEffect, useMemo } from 'react';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // 1. Synchronous State Initialization
  const [user, setUser] = useState(() => {
    if (typeof window !== 'undefined') {
      const storedUser = localStorage.getItem('user');
      return storedUser ? JSON.parse(storedUser) : null;
    }
    return null;
  });

  // 2. Synchronous Loading Initialization
  // On the server, it's true. On the client, it's false because we checked localStorage above.
  const [loading, setLoading] = useState(() => {
    return typeof window === 'undefined';
  });

  // 3. Keep useEffect ONLY for syncing data TO localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (user) {
        localStorage.setItem('user', JSON.stringify(user));
      } else {
        localStorage.removeItem('user');
      }
    }
  }, [user]);

  // 4. Memoize context value to prevent unnecessary downstream renders
  const authInfo = useMemo(() => ({
    user,
    setUser,
    loading
  }), [user, loading]);

  return (
    <AuthContext.Provider value={authInfo}>
      {children}
    </AuthContext.Provider>
  );
};