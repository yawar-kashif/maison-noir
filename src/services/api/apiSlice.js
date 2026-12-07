import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const USE_MOCK_DATA = import.meta.env.VITE_USE_LIVE_API !== 'true';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    credentials: 'include',
    prepareHeaders: (headers) => {
      headers.set('X-Requested-With', 'XMLHttpRequest');
      const token =
        typeof window !== 'undefined'
          ? window.localStorage.getItem('maison_noir_token')
          : null;
          
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['Product', 'Category', 'Cart', 'Wishlist', 'Order', 'User'],
  endpoints: () => ({}),
});
