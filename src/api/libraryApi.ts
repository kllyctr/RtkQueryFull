import { baseApi } from "./baseApi";

export interface LibraryItem {
  id: number;
  title: string;
  [key: string]: any;
}

export const libraryApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getLibrary: build.query<LibraryItem[], void>({
      query: () => "/v1/library",
    }),
  }),
  overrideExisting: false,
});

export const { useGetLibraryQuery } = libraryApi;
