import React, { createContext, useContext, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { signIn, signOut } from '../store/authSlice';
import type { RootState } from '../store/rootReducer';
import { tokenStorage } from '../../shared/lib/tokenStorage';

type AuthState = {
  isAuthenticated: boolean;
  signIn: () => void;
  signOut: () => void;
};

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector((s: RootState) => s.auth.isAuthenticated);

  useEffect(() => {
    tokenStorage.loadTokens();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        signIn: () => dispatch(signIn()),
        signOut: () => dispatch(signOut()),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
