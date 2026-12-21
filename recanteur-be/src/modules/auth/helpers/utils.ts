import passport from "passport";
import { ExtractJwt } from "passport-jwt";
import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.resolve(`./shared/environments/.env.${process.env.NODE_ENV}`),
});

// Setup options for the JWT strategy
export const jwtOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey: process.env.ACCESS_TOKEN_SECRET as string,
};

// Middleware to protect routes that require authentication
export const adminAuth = passport.authenticate("admin", {
  session: false,
});
export const managerAuth = passport.authenticate("manager", {
  session: false,
});
export const kotahkarAuth = passport.authenticate("kotahkar", {
  session: false,
});
export const subscriberAuth = passport.authenticate("subscriber", {
  session: false,
});
