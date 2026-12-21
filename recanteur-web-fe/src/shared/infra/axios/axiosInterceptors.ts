import Axios from "axios";
import { getElapsedMins } from "./choresUtils";
import dayjs from "dayjs";
import { jwtDecode } from "jwt-decode";
import { TokenService } from "./TokenService";

const qs = require("qs");

const publicHeaders = {
  "Content-Type": "application/x-www-form-urlencoded",
};

const orgSelectorHeaders = {
  "Content-Type": "application/json;charset=UTF-8",
};

const protectedHeadersContent = {
  // 'Content-Type' : 'application/octet-stream',
  "Content-Disposition": "attachment;filename=TrafficSummaryReport.xlsx",
  "Content-Type":
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
};

// ************ Refresh token api payload *********
export const payload = qs.stringify({
  refreshToken: JSON.parse(localStorage.getItem("refreshToken") || "{}"),
});

const { REACT_APP_BASE_URL, REACT_APP_AUTH_URL } = process.env;

const authUrl = REACT_APP_AUTH_URL;
const baseUrl = REACT_APP_BASE_URL;

export const $axiosPublicContentJSON = Axios.create({
  headers: { ...orgSelectorHeaders },
  timeout: 10000,
  baseURL: baseUrl,
});

export const $axiosPublic = Axios.create({
  headers: { ...publicHeaders },
  timeout: 10000,
  baseURL: authUrl,
});

export const getRefreshedAccess = async (payload: string) => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  try {
    const resp: any = await $axiosPublic.post(`auth/${user}/token`, payload);

    //@ts-ignore
    localStorage.setItem("accessToken", JSON.stringify(resp.data.access_token));
    //@ts-ignore
    localStorage.setItem(
      "refreshToken",
      JSON.stringify(resp.data.refresh_token)
    );
  } catch (error) {
    TokenService.removeUser();
    window.location.href = "/";
  }
};

// export const $axiosProtected = () => {
const accessToken = JSON.parse(localStorage.getItem("accessToken") || "{}");
const protectedHeaders = {
  // "Content-Type": "application/json;charset=UTF-8",
  Authorization: `Bearer ${accessToken}`,
};

// ***************** Axios instance *********
const $axiosProtected = Axios.create({
  headers: { ...protectedHeaders },
  timeout: 1000000,
  baseURL: baseUrl,
});

// **************** Interceptor logic **********
// $axiosProtected.interceptors.request.use(
//   async (config) => {
//     // const accessToken = TokenService.getAccessToken(); // Assuming TokenService is defined

//     if (accessToken) {
//       const user: any = jwtDecode(accessToken);
//       const isExpired = dayjs.unix(user.exp).diff(dayjs()) < 1;

//       if (!isExpired) {
//         config.headers.Authorization = `Bearer ${accessToken}`;
//         return config;
//       } else {
//         try {
//           const response: any = await getRefreshedAccess(payload); // Function to refresh access token

//           if (response && response.data && response.data.access_token) {
//             const newAccessToken = response.data.access_token;
//             config.headers.Authorization = `Bearer ${newAccessToken}`;
//             // Update stored access token
//             localStorage.setItem(
//               "logginSession",
//               JSON.stringify(new Date().getTime())
//             );
//             localStorage.setItem("accessToken", newAccessToken);
//           }

//           return config;
//         } catch (error) {
//           // Handle error refreshing token
//           console.error("Error refreshing access token:", error);
//           throw error; // Throw error to reject the request
//         }
//       }
//     } else {
//       // Handle case where there is no access token available
//       console.error("Access token not available");
//       throw new Error("Access token not available");
//     }
//   },
//   (error) => {
//     // Handle request error
//     console.error("Request error:", error);
//     return Promise.reject(error);
//   }
// );

export const $axiosProtectedContent = () => {
  const instance = Axios.create({
    headers: { ...protectedHeadersContent },
    timeout: 10000,
    baseURL: baseUrl,
    responseType: "blob",
  });
  instance.interceptors.request.use(async (config) => {
    //@ts-ignore
    const remainingTime = getElapsedMins(
      JSON.parse(localStorage.getItem("logginSession") || "{}"),
      new Date().getTime()
    );
    if (remainingTime >= 45) {
      TokenService.removeUser();
      window.location.href = "/login";
    }
    localStorage.setItem("logginSession", JSON.stringify(new Date().getTime()));
    return config;
  });

  return instance;
};

export default $axiosProtected;
