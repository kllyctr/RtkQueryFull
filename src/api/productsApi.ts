import { baseApi } from "./baseApi";

export interface Product {
  id: number;
  name: string;
  description?: string;
  price?: number;
  category_id?: number;
  [key: string]: any;
}

export const productsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProducts: build.query<Product[], void>({
      query: () => "/v1/products",
    }),
    getFeaturedProducts: build.query<Product[], void>({
      query: () => "/v1/products/featured",
    }),
    getProductById: build.query<Product, number>({
      query: (id) => `/v1/products/${id}`,
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetProductsQuery,
  useGetFeaturedProductsQuery,
  useGetProductByIdQuery,
} = productsApi;
