import $axiosProtected from "@/shared/infra/axios/axiosInterceptors";
import { axiosBaseQuery } from "@/shared/infra/axios/axiosUtils";
import { createApi } from "@reduxjs/toolkit/query/react";

// Define a service using a base URL and expected endpoints
const baseApiQuery = axiosBaseQuery.bind(null, $axiosProtected);

export const onboardApi = createApi({
  reducerPath: "onboardApi",
  baseQuery: baseApiQuery,
  endpoints(build) {
    return {
      onboardManager: build.mutation({
        query: (payload) => {
          return {
            url: `/api/v1/web/manager/onboard`,
            method: "post",
            headers: {
              "Content-Type": "multipart/form-data",
            },
            data: payload,
          };
        },
      }),
      onboardKothakar: build.mutation({
        query: (payload) => {
          return {
            url: `/api/v1/web/kothakar/onboard`,
            method: "post",
            headers: {
              "Content-Type": "multipart/form-data",
            },
            data: payload,
          };
        },
      }),
    };
  },
});
// Here a hook will get generated automatically
export const { useOnboardManagerMutation, useOnboardKothakarMutation } =
  onboardApi;
