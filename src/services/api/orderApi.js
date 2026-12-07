import { apiSlice, USE_MOCK_DATA } from './apiSlice';
import { SAMPLE_ACCOUNT_PROFILE } from '../../data/products';

export const orderApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query({
      queryFn: async (_arg, _api, _extra, baseQuery) => {
        if (!USE_MOCK_DATA) {
          return baseQuery('/orders');
        }
        return { data: SAMPLE_ACCOUNT_PROFILE.orders };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Order', id })),
              { type: 'Order', id: 'LIST' },
            ]
          : [{ type: 'Order', id: 'LIST' }],
    }),
    getOrderById: builder.query({
      queryFn: async (orderId, _api, _extra, baseQuery) => {
        if (!USE_MOCK_DATA) {
          return baseQuery(`/orders/${orderId}`);
        }
        const order = SAMPLE_ACCOUNT_PROFILE.orders.find((item) => item.id === orderId);
        if (!order) {
          return { error: { status: 404, data: { message: 'Order not found' } } };
        }
        return { data: order };
      },
      providesTags: (_result, _error, id) => [{ type: 'Order', id }],
    }),
    createOrder: builder.mutation({
      query: (orderPayload) => ({
        url: '/orders',
        method: 'POST',
        body: orderPayload,
      }),
      invalidatesTags: [{ type: 'Order', id: 'LIST' }, 'Cart'],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderByIdQuery,
  useCreateOrderMutation,
} = orderApi;
