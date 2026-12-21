import passport from "passport";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import dotenv from "dotenv";
import path from "path";
import Subscriber from "../../../models/Subscriber";

dotenv.config({
  path: path.resolve(`./environments/.env.${process.env.NODE_ENV}`),
});

// Setup options for the JWT strategy
const jwtOptions = {
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  secretOrKey:
    "9eb0375240597b64705eeb50c4e59030e009be11813b55e054e328af769a65a7e272",
};

// Create JWT strategy
export const jwtStrategy = new JwtStrategy(
  jwtOptions,
  async (payload, done) => {
    // Check if the user exists in the database based on the payload subfield (usually user ID)
    try {
      const user = await Subscriber.findById(payload?.aud);

      if (user) {
        return done(null, user);
      }

      return done(null, false);
    } catch (error) {
      return done(error, false);
    }
  }
);

// Middleware to protect routes that require authentication
export const requireAuth = passport.authenticate("jwt", { session: false });
