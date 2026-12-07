import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    cartDrawerOpen: false,
    searchOpen: false,
    mobileMenuOpen: false,
    quickViewProductId: null,
    announcementVisible: true,
    toasts: [],
  },
  reducers: {
    setCartDrawerOpen: (state, action) => {
      state.cartDrawerOpen = action.payload;
    },
    setSearchOpen: (state, action) => {
      state.searchOpen = action.payload;
    },
    setMobileMenuOpen: (state, action) => {
      state.mobileMenuOpen = action.payload;
    },
    setQuickViewProductId: (state, action) => {
      state.quickViewProductId = action.payload;
    },
    dismissAnnouncement: (state) => {
      state.announcementVisible = false;
    },
    addToast: (state, action) => {
      const id = Date.now() + Math.random();
      state.toasts.push({
        id,
        title: action.payload.title,
        description: action.payload.description || '',
        tone: action.payload.tone || 'neutral',
      });
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
  },
});

export const {
  setCartDrawerOpen,
  setSearchOpen,
  setMobileMenuOpen,
  setQuickViewProductId,
  dismissAnnouncement,
  addToast,
  removeToast,
} = uiSlice.actions;

export default uiSlice.reducer;
