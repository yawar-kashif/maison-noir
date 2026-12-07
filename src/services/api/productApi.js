import { apiSlice, USE_MOCK_DATA } from './apiSlice';
import { CATEGORIES, PRODUCTS } from '../../data/products';

function filterAndSortProducts(list, params = {}) {
  const { category, search, minPrice, maxPrice, sortBy, featured, newArrival } = params;
  let result = [...list];

  if (category && category !== 'All') {
    result = result.filter(
      (item) => item.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (featured) {
    result = result.filter((item) => item.featured);
  }

  if (newArrival) {
    result = result.filter((item) => item.newArrival);
  }

  if (search && search.trim()) {
    const q = search.trim().toLowerCase();
    result = result.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
    );
  }

  if (typeof minPrice === 'number' && !Number.isNaN(minPrice)) {
    result = result.filter((item) => item.price >= minPrice);
  }

  if (typeof maxPrice === 'number' && !Number.isNaN(maxPrice)) {
    result = result.filter((item) => item.price <= maxPrice);
  }

  switch (sortBy) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'rating':
      result.sort((a, b) => b.rating - a.rating);
      break;
    case 'newest':
      result.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
      break;
    default:
      result.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  return result;
}

export const productApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query({
      queryFn: async (params = {}, _api, _extra, baseQuery) => {
        if (!USE_MOCK_DATA) {
          const searchParams = new URLSearchParams();
          Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== null && value !== '') {
              searchParams.set(key, String(value));
            }
          });
          return baseQuery(`/products?${searchParams.toString()}`);
        }
        return { data: filterAndSortProducts(PRODUCTS, params) };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Product', id })),
              { type: 'Product', id: 'LIST' },
            ]
          : [{ type: 'Product', id: 'LIST' }],
    }),
    getProductById: builder.query({
      queryFn: async (id, _api, _extra, baseQuery) => {
        if (!USE_MOCK_DATA) {
          return baseQuery(`/products/${id}`);
        }
        const found = PRODUCTS.find((item) => item.id === id);
        if (!found) {
          return {
            error: {
              status: 404,
              data: { message: 'Product piece not found in the archive.' },
            },
          };
        }
        return { data: found };
      },
      providesTags: (_result, _error, id) => [{ type: 'Product', id }],
    }),
    getCategories: builder.query({
      queryFn: async (_arg, _api, _extra, baseQuery) => {
        if (!USE_MOCK_DATA) {
          return baseQuery('/categories');
        }
        return { data: CATEGORIES };
      },
      providesTags: [{ type: 'Category', id: 'LIST' }],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
} = productApi;
