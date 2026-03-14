import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query';
import Toast from 'react-native-toast-message';
import { tokenStorage } from '../lib/tokenStorage';

type RefreshResponse = {
  token: string;
  refreshToken: string;
};

const rawBaseQuery = fetchBaseQuery({
  baseUrl: 'https://api.parkrent.dev/v1', // replace with real URL when backend is ready
  prepareHeaders: (headers) => {
    const token = tokenStorage.getAccessToken();
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status !== 401) {
    return result;
  }

  // --- 401: attempt token refresh ---
  const refreshToken = tokenStorage.getRefreshToken();

  if (refreshToken) {
    const refreshResult = await rawBaseQuery(
      { url: '/auth/refresh', method: 'POST', body: { refreshToken } },
      api,
      extraOptions,
    );

    if (refreshResult.data) {
      const { token, refreshToken: newRefresh } = refreshResult.data as RefreshResponse;
      tokenStorage.setTokens(token, newRefresh);

      // Retry original request — prepareHeaders will pick up the new token
      result = await rawBaseQuery(args, api, extraOptions);
      return result;
    }
  }

  // --- Refresh failed or no refresh token: force logout ---
  tokenStorage.clearTokens();
  api.dispatch({ type: 'auth/signOut' });
  api.dispatch({ type: 'api/resetApiState' });
  Toast.show({
    type: 'error',
    text1: 'Session expired',
    text2: 'Please sign in again.',
  });

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['User', 'Car', 'ParkingSpot', 'ParkingHistory', 'ActiveReservation', 'CommunityPost'],
  endpoints: () => ({}),
});
