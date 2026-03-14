import { baseApi } from '../../../shared/api/baseApi';
import { tokenStorage } from '../../../shared/lib/tokenStorage';
import type { LoginCredentials, LoginResponse } from '../model/types';

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation<LoginResponse, LoginCredentials>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: credentials,
      }),
      async onQueryStarted(_arg, { queryFulfilled }) {
        const { data } = await queryFulfilled;
        tokenStorage.setTokens(data.token, data.refreshToken);
      },
      invalidatesTags: ['User'],
    }),

    logout: build.mutation<void, void>({
      query: () => ({ url: '/auth/logout', method: 'POST' }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        await queryFulfilled;
        tokenStorage.clearTokens();
        dispatch({ type: 'auth/signOut' });
        dispatch({ type: 'api/resetApiState' });
      },
      invalidatesTags: ['User', 'Car', 'ParkingSpot', 'ParkingHistory', 'ActiveReservation', 'CommunityPost'],
    }),
  }),
});

export const { useLoginMutation, useLogoutMutation } = authApi;
