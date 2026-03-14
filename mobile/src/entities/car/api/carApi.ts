import { baseApi } from '../../../shared/api/baseApi';
import type { Car } from '../model/types';

export const carApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCars: build.query<Car[], void>({
      query: () => '/cars',
      providesTags: ['Car'],
    }),
  }),
});

export const { useGetCarsQuery: useCars } = carApi;
