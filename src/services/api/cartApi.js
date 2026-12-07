import { apiSlice } from './apiSlice';

export const cartApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getRemoteCart: builder.query({
      query: () => '/cart',
      providesTags: ['Cart'],
    }),
    syncCart: builder.mutation({
      query: (items) => ({
        url: '/cart/sync',
        method: 'PUT',
        body: { items },
      }),
      invalidatesTags: ['Cart'],
    }),
    getRemoteWishlist: builder.query({
      query: () => '/wishlist',
      providesTags: ['Wishlist'],
    }),
    toggleRemoteWishlist: builder.mutation({
      query: (productId) => ({
        url: `/wishlist/${productId}`,
        method: 'POST',
      }),
      invalidatesTags: ['Wishlist'],
    }),
  }),
});

export const {
  useGetRemoteCartQuery,
  useSyncCartMutation,
  useGetRemoteWishlistQuery,
  useToggleRemoteWishlistMutation,
} = cartApi;
