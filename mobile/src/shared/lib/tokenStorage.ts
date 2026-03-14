import * as SecureStore from 'expo-secure-store';

// In-memory cache — keeps reads synchronous for prepareHeaders
let accessToken: string | null = null;
let refreshToken: string | null = null;

export const tokenStorage = {
  // Synchronous reads (from memory)
  getAccessToken: (): string | null => accessToken,
  getRefreshToken: (): string | null => refreshToken,

  // Write to memory immediately, persist in the background
  setTokens: (newAccessToken: string, newRefreshToken: string): void => {
    accessToken = newAccessToken;
    refreshToken = newRefreshToken;
    SecureStore.setItemAsync('access_token', newAccessToken).catch(console.error);
    SecureStore.setItemAsync('refresh_token', newRefreshToken).catch(console.error);
  },

  clearTokens: (): void => {
    accessToken = null;
    refreshToken = null;
    SecureStore.deleteItemAsync('access_token').catch(console.error);
    SecureStore.deleteItemAsync('refresh_token').catch(console.error);
  },

  // Call once on app start to hydrate memory from secure storage
  loadTokens: async (): Promise<void> => {
    accessToken = await SecureStore.getItemAsync('access_token');
    refreshToken = await SecureStore.getItemAsync('refresh_token');
  },
};
