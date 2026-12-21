/**
 * List of popular middlewares
 *
 * actionCreatorInvariant
 * immutableStateInvariant
 * thunk
 * logger
 * serializableStateInvariant
 */

// Adding the api middleware enables caching, invalidation, polling,
// and other useful features of `rtk-query`.

import { typecodeApis } from "../services";
export const middlewares = [typecodeApis.middleware];
