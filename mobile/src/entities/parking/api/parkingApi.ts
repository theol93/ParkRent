import { baseApi } from '../../../shared/api/baseApi';
import type { ActiveReservation, ParkingHistoryItem, ParkingSpot } from '../model/types';

export const parkingApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getParkingSpots: build.query<ParkingSpot[], void>({
      query: () => '/parking/spots',
      providesTags: ['ParkingSpot'],
    }),
    getParkingHistory: build.query<ParkingHistoryItem[], void>({
      query: () => '/parking/history',
      providesTags: ['ParkingHistory'],
    }),
    getActiveReservation: build.query<ActiveReservation, void>({
      query: () => '/parking/reservations/active',
      providesTags: ['ActiveReservation'],
    }),
  }),
});

export const {
  useGetParkingSpotsQuery: useParkingSpots,
  useGetParkingHistoryQuery: useParkingHistory,
  useGetActiveReservationQuery: useActiveReservation,
} = parkingApi;
