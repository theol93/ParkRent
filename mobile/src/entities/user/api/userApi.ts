import { baseApi } from '../../../shared/api/baseApi';
import type { User } from '../model/types';

export const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getMe: build.query<User, void>({
      query: () => '/users/me',
      providesTags: ['User'],
    }),
  }),
});

export const { useGetMeQuery: useCurrentUser } = userApi;
