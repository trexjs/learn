// import { AxiosInstance } from "axios";
// import { paths, operations } from "./api/v1";
// import { axiosProtected } from ".";

// // Define request options interface
// interface RequestOptions<T extends keyof paths> {
//   path: T;
//   method: keyof paths[T];
//   data?: any; // Adjust as per your data structure
//   params?: any;
// }

// // Define response interface
// interface ApiResponse<T> {
//   data?: T;
//   error?: any;
// }

// // Define axiosBaseQuery function
// const axiosBaseQuery = async <T, P extends keyof paths>(
//   axiosInstance: AxiosInstance,
//   { path, method, data, params }: RequestOptions<P>
// ): Promise<ApiResponse<T>> => {
//   try {
//     const response = await axiosInstance.request<T>({
//       url: path,
//       method,
//       data,
//       params,
//     });

//     return { data: response.data };
//   } catch (error: any) {
//     return {
//       error: error.response?.data ?? "Network Error: Unable to fetch data",
//     };
//   }
// };

// export { axiosBaseQuery };
export {};
