export type ParkingSpot = {
  id: string;
  name: string;
  label: string;
  spots: number;
  priceAed: number;
  /** Percentage string e.g. '22%' for absolute positioning on the mock map */
  left: string;
  top: string;
  color: string;
};

export type ParkingHistoryItem = {
  id: string;
  place: string;
  label: string;
  minutes: number;
  spots: string;
};

export type ActiveReservation = {
  id: string;
  location: string;
  sublocation: string;
  startTime: string;
  startDate: string;
  endTime: string;
  endDate: string;
  priceAed: number;
};
