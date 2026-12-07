import { createSlice } from '@reduxjs/toolkit';
import { SAMPLE_ACCOUNT_PROFILE } from '../../data/products';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    // Frontend UI preview state; real authentication connects via Express + Supabase Auth.
    isAuthenticated: false,
    backendConnected: false,
    profile: SAMPLE_ACCOUNT_PROFILE,
    addresses: SAMPLE_ACCOUNT_PROFILE.addresses,
    orders: SAMPLE_ACCOUNT_PROFILE.orders,
  },
  reducers: {
    updatePreviewProfile: (state, action) => {
      state.profile = { ...state.profile, ...action.payload };
    },
    addPreviewAddress: (state, action) => {
      state.addresses.push({
        id: `addr-${Date.now()}`,
        ...action.payload,
      });
    },
    removePreviewAddress: (state, action) => {
      state.addresses = state.addresses.filter((addr) => addr.id !== action.payload);
    },
    setDefaultAddress: (state, action) => {
      state.addresses = state.addresses.map((addr) => ({
        ...addr,
        isDefault: addr.id === action.payload,
      }));
    },
    clearLocalSessionState: (state) => {
      state.isAuthenticated = false;
    },
  },
});

export const {
  updatePreviewProfile,
  addPreviewAddress,
  removePreviewAddress,
  setDefaultAddress,
  clearLocalSessionState,
} = authSlice.actions;

export default authSlice.reducer;
