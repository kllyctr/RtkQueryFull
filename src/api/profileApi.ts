import { baseApi } from "./baseApi";

export interface Profile {
  id?: number;
  first_name?: string;
  last_name?: string;
  email?: string;
  mobile?: string;
  phone?: string;
  [key: string]: any;
}

export interface UpdateProfileRequest {
  first_name?: string;
  last_name?: string;
  mobile?: string;
  phone?: string;
}

export const profileApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProfile: build.query<Profile, void>({
      query: () => "/v1/profile",
    }),
    updateProfile: build.mutation<Profile, UpdateProfileRequest>({
      query: (body) => ({
        url: "/v1/profile/update-profile",
        method: "PUT",
        body,
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useGetProfileQuery, useUpdateProfileMutation } = profileApi;
