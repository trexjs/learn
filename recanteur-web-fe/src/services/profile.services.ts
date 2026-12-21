import $axiosProtected from "@/shared/infra/axios/axiosInterceptors";
import { axiosBaseQuery } from "@/shared/infra/axios/axiosUtils";
import { createApi } from "@reduxjs/toolkit/query/react";

// Define a service using a base URL and expected endpoints
const baseApiQuery = axiosBaseQuery.bind(null, $axiosProtected);

export const profileApi = createApi({
  reducerPath: "profileApi",
  baseQuery: baseApiQuery,
  endpoints(build) {
    return {
      getProfile: build.query({
        query: (payload: { user: string; id: string }) => {
          const { user, id } = payload;
          return {
            url: `/api/v1/web/${user}/profile`,
            method: "get",
            params: { id: JSON.parse(id) },
          };
        },
      }),
    };
  },
});
// Here a hook will get generated automatically
export const { useGetProfileQuery } = profileApi;
