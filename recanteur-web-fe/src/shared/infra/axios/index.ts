// import { axiosPrivate, axiosPublic } from "./axiosInterceptors";
// import { axiosBaseQuery } from "./axiosUtils";

// export { axiosBaseQuery };

import axiosProtected, { $axiosPublic } from "./axiosInterceptors";

export { axiosProtected, $axiosPublic };
