import { baseApi } from '../../../shared/api/baseApi';
import type { CommunityPost } from '../model/types';

export const communityApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCommunityPosts: build.query<CommunityPost[], void>({
      query: () => '/community/posts',
      providesTags: ['CommunityPost'],
    }),
  }),
});

export const { useGetCommunityPostsQuery: useCommunityPosts } = communityApi;
