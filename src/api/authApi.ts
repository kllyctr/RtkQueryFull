import { baseApi } from "./baseApi";

export interface SignUpRequest {
  first_name: string;
  last_name: string;
  email: string;
  mobile: string;
  phone: string;
  password: string;
}

export interface SignUpResponse {
  id?: number | string;
  first_name?: string;
  last_name?: string;
  email?: string;
  mobile?: string;
  phone?: string;
  token?: string;
  [key: string]: any;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    signUp: build.mutation<SignUpResponse, SignUpRequest>({
      query: (body) => ({
        url: "/oauth/sign-up",
        method: "POST",
        body,
      }),
    }),
  }),
  overrideExisting: false,
});

export const { useSignUpMutation } = authApi;
