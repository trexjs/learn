import $axiosProtected from "@/shared/infra/axios/axiosInterceptors";
import { axiosBaseQuery } from "@/shared/infra/axios/axiosUtils";
import { createApi } from "@reduxjs/toolkit/query/react";
import qs from "qs";

// Define a service using a base URL and expected endpoints
const baseApiQuery = axiosBaseQuery.bind(null, $axiosProtected);

export const userMgt: any = createApi({
  reducerPath: "userMgt",
  baseQuery: baseApiQuery,
  endpoints(build) {
    return {
      getManagerList: build.query({
        query: (payload) => {
          const { limit, page, cluster_id } = payload;
          let obj = {};
          if (cluster_id === "none") {
            obj = { limit, page };
          } else {
            obj = { limit, page, cluster_id };
          }

          return {
            url: `/api/v1/web/manager/get-all`,
            method: "get",
            params: obj,
          };
        },
      }),
      getManagerListNoPagination: build.query({
        query: () => {
          return {
            url: `/api/v1/web/manager/all`,
            method: "get",
          };
        },
      }),
      searchManager: build.mutation({
        query: (payload) => {
          return {
            url: `/api/v1/web/manager/search`,
            method: "post",
            data: qs.stringify(payload),
          };
        },
      }),
      assignManager: build.mutation({
        query: (payload) => {
          return {
            url: `/api/v1/web/cluster/assign-manager-to-clusters`,
            method: "post",
            data: qs.stringify(payload),
          };
        },
      }),
    };
  },
});
// Here a hook will get generated automatically
export const {
  useGetManagerListQuery,
  useSearchManagerMutation,
  useGetManagerListNoPaginationQuery,
  useAssignManagerMutation,
} = userMgt;
