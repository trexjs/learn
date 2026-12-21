import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { REACT_APP_AUTH_URL } from "../../presentation/constants";

// function serializeFormData(formData: any) {
//   const params = new URLSearchParams();
//   for (const [key, value] of Object.entries(formData)) {
//     // @ts-ignore
//     params.append(key, value);
//   }
//   return params.toString();
// }

// Define a service using a base URL and expected endpoints
export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({ baseUrl: REACT_APP_AUTH_URL }),
  endpoints: (builder) => ({
    login: builder.mutation({
      query(payload) {
        const realmName = "hr360";
        payload.grant_type = "password";
        payload.client_id = "hr360-web";

        // const serializedData = serializeFormData(payload);
        const serializedData = payload;
        return {
          url: `/auth/realms/${realmName}/protocol/openid-connect/token`,
          method: "POST",
          body: serializedData,
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
        };
      },
    }),
    refresh: builder.mutation({
      query(payload) {
        const realmName = "hr360";
        payload.grant_type = "refresh-token";
        payload.client_id = "hr360-web";
        payload.refresh_token = Cache;

        // const serializedData = serializeFormData(payload);
        const serializedData = payload;
        return {
          url: `/auth/realms/${realmName}/protocol/openid-connect/token`,
          method: "POST",
          body: serializedData,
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
