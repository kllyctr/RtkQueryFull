// src/api/categoriesApi.ts
import { baseApi } from "./baseApi";

export interface Category {
  id: number;
  name: string;
}

export const categoriesApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: (build) => ({
    getCategories: build.query<Category[], void>({
      query: () => "/v1/categories",
    }),
  }),
});

export const { useGetCategoriesQuery } = categoriesApi;
