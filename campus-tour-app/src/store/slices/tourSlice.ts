import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TourRoute, LocationPoint, LatLng } from '../../types';

interface TourState {
  availableTours: TourRoute[];
  currentTour: TourRoute | null;
  currentLocation: LatLng | null;
  nearbyPoints: LocationPoint[];
  isNavigating: boolean;
  tourProgress: number; // percentage
  isLoading: boolean;
  error: string | null;
}

const initialState: TourState = {
  availableTours: [],
  currentTour: null,
  currentLocation: null,
  nearbyPoints: [],
  isNavigating: false,
  tourProgress: 0,
  isLoading: false,
  error: null,
};

const tourSlice = createSlice({
  name: 'tour',
  initialState,
  reducers: {
    setAvailableTours: (state, action: PayloadAction<TourRoute[]>) => {
      state.availableTours = action.payload;
    },
    setCurrentTour: (state, action: PayloadAction<TourRoute | null>) => {
      state.currentTour = action.payload;
      state.tourProgress = 0;
    },
    setCurrentLocation: (state, action: PayloadAction<LatLng>) => {
      state.currentLocation = action.payload;
    },
    setNearbyPoints: (state, action: PayloadAction<LocationPoint[]>) => {
      state.nearbyPoints = action.payload;
    },
    startNavigation: (state) => {
      state.isNavigating = true;
    },
    stopNavigation: (state) => {
      state.isNavigating = false;
      state.tourProgress = 0;
    },
    updateTourProgress: (state, action: PayloadAction<number>) => {
      state.tourProgress = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setAvailableTours,
  setCurrentTour,
  setCurrentLocation,
  setNearbyPoints,
  startNavigation,
  stopNavigation,
  updateTourProgress,
  setLoading,
  setError,
} = tourSlice.actions;

export default tourSlice.reducer;