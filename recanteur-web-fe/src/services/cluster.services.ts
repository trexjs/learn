import $axiosProtected from "@/shared/infra/axios/axiosInterceptors";
import { axiosBaseQuery } from "@/shared/infra/axios/axiosUtils";
import { createApi } from "@reduxjs/toolkit/query/react";

// Define a service using a base URL and expected endpoints
const baseApiQuery = axiosBaseQuery.bind(null, $axiosProtected);

export const clusterApi = createApi({
  reducerPath: "clusterApi",
  baseQuery: baseApiQuery,
  endpoints(build) {
    return {
      createCluster: build.mutation({
        query: (payload) => {
          return {
            url: `/api/v1/web/cluster/create`,
            method: "post",
            headers: {
              "Content-Type": "multipart/form-data",
            },
            data: payload,
          };
        },
      }),
      getCluster: build.query({
        query: (payload) => {
          const { limit, page, status } = payload;
          let obj = {};
          if (status !== "All") {
            obj = { limit, page, status };
          } else {
            obj = { limit, page };
          }
          return {
            url: `/api/v1/web/cluster/get-all`,
            method: "get",
            params: obj,
          };
        },
      }),
      getAllCluster: build.query({
        query: () => {
          return {
            url: `/api/v1/web/cluster/all`,
            method: "get",
          };
        },
      }),
    };
  },
});
// Here a hook will get generated automatically
export const {
  useCreateClusterMutation,
  useGetClusterQuery,
  useGetAllClusterQuery,
} = clusterApi;
