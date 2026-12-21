/* eslint-disable @typescript-eslint/no-explicit-any */
import { AxiosInstance } from "axios";

interface Res {
  url: string;
  method: string;
  data?: any;
  params?: any;
}

const axiosBaseQuery = async (
  axiosInstance: AxiosInstance,
  { url, method, data, params }: Res
): Promise<any> => {
  try {
    const response = await axiosInstance.request({
      url,
      method,
      data,
      params,
    });

    // return response.data;
    return { data: response.data };
  } catch (error: any) {
    return {
      error: error ?? "Network Error: Unable to fetch data",
    };
  }
};

export { axiosBaseQuery };
