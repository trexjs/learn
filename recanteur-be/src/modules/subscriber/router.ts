import express from "express";

import * as subscriber from "./controller";
import { imageUpload } from "../../shared/middlewares/imageUpload";
import { subscriberAuth } from "../auth/helpers/utils";

export const subscriberWebRouter = express.Router();
export const subscriberMobileRouter = express.Router();
export const subscriberSharedRouter = express.Router();

// Web routes
subscriberWebRouter.get("/profile", subscriber.getSubscriberProfile);
subscriberWebRouter.get("/get-all", subscriber.getAllSubscribers);
subscriberWebRouter.get("/get-all/active", subscriber.getAllActiveSubscribers);
subscriberWebRouter.put("/disable", subscriber.disableSubscriber);

// Mobile routes
subscriberMobileRouter.post(
  "/onboard",
  imageUpload({
    profile: "picture",
  }),
  subscriber.onboardSubscriber
);

// Shared routes
