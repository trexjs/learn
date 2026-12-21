import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { typecodeApis } from "../services/global.services";
import { authApi } from "@/services/auth.services";
import { clusterApi } from "@/services/cluster.services";
import { onboardApi } from "@/services/onboarding.services";
import { userMgt } from "@/services/userMgt.services";
import { kothakarAPI } from "@/services/kothakar.services";
import { profileApi } from "@/services/profile.services";

// Combine the MFE-specific reducer with the shared reducer
const rootReducer = combineReducers({
  // [testApis.reducerPath]: testApis.reducer,
  // shared
  [typecodeApis.reducerPath]: typecodeApis.reducer,
  [authApi.reducerPath]: authApi.reducer,
  [clusterApi.reducerPath]: clusterApi.reducer,
  [onboardApi.reducerPath]: onboardApi.reducer,
  [userMgt.reducerPath]: userMgt.reducer,
  [kothakarAPI.reducerPath]: kothakarAPI.reducer,
  [profileApi.reducerPath]: profileApi.reducer,
});

const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      typecodeApis?.middleware,
      authApi?.middleware,
      clusterApi?.middleware,
      onboardApi?.middleware,
      userMgt?.middleware,
      kothakarAPI?.middleware,
      profileApi?.middleware,
    ]),
});

export default store;
