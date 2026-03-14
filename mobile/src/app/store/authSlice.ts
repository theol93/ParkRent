import { createSlice } from '@reduxjs/toolkit';

type AuthState = { isAuthenticated: boolean };

const initialState: AuthState = { isAuthenticated: true };

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signIn: (state) => { state.isAuthenticated = true; },
    signOut: (state) => { state.isAuthenticated = false; },
  },
});

export const { signIn, signOut } = authSlice.actions;
