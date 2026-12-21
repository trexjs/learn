export const TokenService = {
  removeUser: () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("logginSession");
    localStorage.removeItem("user");
    localStorage.removeItem("userId");
    localStorage.removeItem("refreshToken");
  },
};
