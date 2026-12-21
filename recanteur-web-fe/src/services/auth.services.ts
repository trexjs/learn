// import {
//   // axiosBaseQuery,
//   // axiosPublic,
//   // @ts-ignore
// } from "@ikuretechsoft/recanteur-pkg/shared/infra";
import { $axiosPublic } from "@/shared/infra/axios";
import { axiosBaseQuery } from "@/shared/infra/axios/axiosUtils";
import { createApi } from "@reduxjs/toolkit/query/react";
import qs from "qs";

// Define a service using a base URL and expected endpoints
const baseApiQuery = axiosBaseQuery.bind(null, $axiosPublic);
export const authApi = createApi({
  reducerPath: "authApi",
  // baseQuery: fetchBaseQuery({
  //   baseUrl: `http://localhost:8000`,
  // }),
  baseQuery: baseApiQuery,
  endpoints: (builder: any) => ({
    login: builder.mutation({
      query(payload: any) {
        const { mobile, password, user } = payload;

        return {
          url: `/auth/${user}/login`,
          method: "POST",
          data: qs.stringify({ mobile, password }),
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          withCredentials: true,
        };
      },
    }),
    refresh: builder.mutation({
      query(payload: any) {
        const realmName = "recanteur";
        payload.grant_type = "refresh_token";
        payload.client_id = "web-fe";
        // payload.refresh_token = Cache;
        payload.client_secret = "ovERgq84wvktzjGy1gb8FTrYejEGpr9A";

        // const serializedData = serializeFormData(payload);
        const serializedData = payload;
        return {
          url: `/auth/realms/${realmName}/protocol/openid-connect/token`,
          method: "POST",
          data: qs.stringify(serializedData),
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        };
      },
    }),
  }),
});

// Here a hook will get generated automatically
export const { useLoginMutation, useRefreshMutation } = authApi;
