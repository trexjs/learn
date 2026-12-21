import { combineReducers } from "@reduxjs/toolkit";

// Global State
// goes in here ...

// Service API's
import { typecodeApis } from "../services";

export const rootReducer = combineReducers({
  // auth: AuthReducer,

  // Add the generated reducer as a specific top-level slice for the apis
  [typecodeApis.reducerPath]: typecodeApis.reducer,
  //   [authApi.reducerPath]: authApi.reducer,
});
