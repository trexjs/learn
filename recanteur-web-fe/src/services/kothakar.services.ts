import $axiosProtected from "@/shared/infra/axios/axiosInterceptors";
import { axiosBaseQuery } from "@/shared/infra/axios/axiosUtils";
import { createApi } from "@reduxjs/toolkit/query/react";

// Define a service using a base URL and expected endpoints
const baseApiQuery = axiosBaseQuery.bind(null, $axiosProtected);

export const kothakarAPI = createApi({
  reducerPath: "kothakarAPI",
  baseQuery: baseApiQuery,
  endpoints(build) {
    return {
      getKothakarList: build.query({
        query: (payload) => {
          const { limit, page, cluster_id } = payload;
          let obj = {};
          if (cluster_id === "none") {
            obj = { limit, page };
          } else {
            obj = { limit, page, cluster_id };
          }

          return {
            url: `/api/v1/web/kothakar/get-all`,
            method: "get",
            params: obj,
          };
        },
      }),
      getKothakarListNoPagination: build.query({
        query: () => {
          return {
            url: `/api/v1/web/kothakar/all`,
            method: "get",
          };
        },
      }),
      searchKothakar: build.mutation({
        query: (payload) => {
          return {
            url: `/api/v1/web/kothakar/search`,
            method: "post",
            data: payload,
          };
        },
      }),
    };
  },
});
// Here a hook will get generated automatically
export const {
  useGetKothakarListQuery,
  useGetKothakarListNoPaginationQuery,
  useSearchKothakarMutation,
} = kothakarAPI;
