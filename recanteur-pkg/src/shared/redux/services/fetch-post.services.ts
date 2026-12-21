import { createApi } from "@reduxjs/toolkit/query/react";
import { axiosPublic } from "../../infra/axios/axiosInterceptors";
import { axiosBaseQuery } from "../../infra/axios/axiosUtils";

export const typecodeApis = createApi({
  // The cache reducer expects to be added at `state.api` (already default - this is optional)
  reducerPath: "api",
  // baseQuery: fetchBaseQuery({ baseUrl: `${baseURL}` }),
  baseQuery: axiosBaseQuery.bind(null, axiosPublic),
  // The "endpoints" represent operations and requests for this server
  endpoints: (builder) => ({
    // The `getTemplates` endpoint is a "query" operation that returns data
    // getTemplates: builder.query({
    //         query: (payload: {
    //                 orgName: string;
    //                 enabled: boolean;
    //                 limit: number;
    //                 page: number;
    //                 type: string;
    //         }) => ({
    //                 url: `/template/get/all?isEnabled=${payload.enabled}&realmName=${
    //                         payload.orgName
    //                 }&limit=${payload.limit}&page=${payload.page}${
    //                         payload.type !== "all" ? `&type=${payload.type}` : ""
    //                 }`,
    //                 method: "GET",
    //         }),
    // }),
    getTemplateById1: builder.query({
      query: (payload) => ({
        url: `/template/get/id?realmName=${payload.org}&id=${payload.id}`,
        method: "GET",
      }),
    }),
    getTodos: builder.query({
      query: () => ({
        url: `/todos`,
        method: "GET",
      }),
    }),
  }),
});

// Export the auto-generated hook query endpoint
export const { useGetTodosQuery } = typecodeApis;
