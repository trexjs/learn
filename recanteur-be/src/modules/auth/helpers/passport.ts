import { Strategy as JwtStrategy } from "passport-jwt";
import { Model } from "mongoose";

import { jwtOptions } from "./utils";
import Manager from "../../../models/Manager";
import Subscriber from "../../../models/Subscriber";
import Admin from "../../../models/Admin";
import Kothakar from "../../../models/Kothakar";

// Create JWT strategy
const jwtStrategy = (UserModel: Model<any>, role: string) => {
  return new JwtStrategy(jwtOptions, async (payload, done) => {
    // Check if the user exists in the database based on the payload subfield (usually user ID)
    try {
      const user = await UserModel.findById(payload?.aud);

      if (user) {
        // Pass the role along with the user
        return done(null, { user, role });
      }

      return done(null, false);
    } catch (error) {
      return done(error, false);
    }
  });
};

export const jwtFor = {
  admin: jwtStrategy(Admin, "admin"),
  manager: jwtStrategy(Manager, "manager"),
  kothakar: jwtStrategy(Kothakar, "kothakar"),
  subscriber: jwtStrategy(Subscriber, "subscriber"),
};
