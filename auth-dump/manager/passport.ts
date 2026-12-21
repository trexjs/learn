import { Strategy as JwtStrategy } from "passport-jwt";

import Manager from "../../../models/Manager";
import { jwtOptions } from "../utils";

// Create JWT strategy
export const jwtStrategy = new JwtStrategy(
  jwtOptions,
  async (payload, done) => {
    // Check if the user exists in the database based on the payload subfield (usually user ID)
    try {
      const user = await Manager.findById(payload?.aud);

      if (user) {
        return done(null, user);
      }

      return done(null, false);
    } catch (error) {
      return done(error, false);
    }
  }
);
