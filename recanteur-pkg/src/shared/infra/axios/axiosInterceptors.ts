import axios from "axios";
import { REACT_APP_BASE_URL } from "../../presentation/constants";

const axiosPublic = axios.create({
  baseURL: REACT_APP_BASE_URL,
  timeout: 1000000,
});
const axiosPrivate = axios.create({
  baseURL: REACT_APP_BASE_URL,
  timeout: 1000000,
});

// Private Interceptors
axiosPrivate.interceptors.request.use(
  (config) => {
    // Modify the request config if needed (e.g., add private headers)
    return config;
  },
  (error) => {
    // Handle request errors
    return Promise.reject(error);
  }
);

// Public Interceptors
axiosPublic.interceptors.request.use(
  (config) => {
    // Modify the request config if needed (e.g., add public headers)
    return config;
  },
  (error) => {
    // Handle request errors
    return Promise.reject(error);
  }
);

// const customFetchFn = async (input: RequestInfo, init?: RequestInit): Promise<any> => {
//         try {
//                 const response = await axiosPrivate.request({
//                         url: input,
//                         method: (init && init.method) || "GET",
//                         data: (init && init.body) || undefined,
//                 } as AxiosRequestConfig);
//                 return response.data;
//         } catch (error) {
//                 throw new Error("Network Error: Unable to fetch data");
//         }
// };

export { axiosPrivate, axiosPublic };
