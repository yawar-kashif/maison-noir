import { createSlice } from '@reduxjs/toolkit';

const WISHLIST_KEY = 'maison_noir_wishlist';
const RECENT_KEY = 'maison_noir_recent';

function loadIds(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveIds(key, ids) {
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: loadIds(WISHLIST_KEY),
    recentlyViewed: loadIds(RECENT_KEY),
  },
  reducers: {
    toggleWishlist: (state, action) => {
      const productId = action.payload;
      const exists = state.items.includes(productId);
      if (exists) {
        state.items = state.items.filter((id) => id !== productId);
      } else {
        state.items.unshift(productId);
      }
      saveIds(WISHLIST_KEY, state.items);
    },
    removeFromWishlist: (state, action) => {
      state.items = state.items.filter((id) => id !== action.payload);
      saveIds(WISHLIST_KEY, state.items);
    },
    clearWishlist: (state) => {
      state.items = [];
      saveIds(WISHLIST_KEY, state.items);
    },
    recordRecentlyViewed: (state, action) => {
      const productId = action.payload;
      if (!productId) return;
      state.recentlyViewed = [
        productId,
        ...state.recentlyViewed.filter((id) => id !== productId),
      ].slice(0, 6);
      saveIds(RECENT_KEY, state.recentlyViewed);
    },
  },
});

export const {
  toggleWishlist,
  removeFromWishlist,
  clearWishlist,
  recordRecentlyViewed,
} = wishlistSlice.actions;

export const selectWishlistIds = (state) => state.wishlist.items;
export const selectRecentlyViewedIds = (state) => state.wishlist.recentlyViewed;

export default wishlistSlice.reducer;
