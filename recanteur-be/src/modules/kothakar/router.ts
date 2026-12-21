import express from "express";

import * as kothakar from "./controller";
import { advancedResults } from "../../shared/middlewares/advancedResults";
import Kotahkar from "../../models/Kothakar";
import { imageUpload } from "../../shared/middlewares/imageUpload";

export const kothakarWebRouter = express.Router();
export const kothakarMobileRouter = express.Router();
export const kothakarSharedRouter = express.Router();

// Web routes

kothakarWebRouter.post(
  "/onboard",
  imageUpload({
    photo: "profile",
  }),
  kothakar.onboardKotahkar
);
kothakarWebRouter.get("/profile", kothakar.getKotahkarProfile);
kothakarWebRouter.get(
  "/get-all",
  // advancedResults(Kotahkar, "manager_id cluster_id"),
  kothakar.getAllKotahkars
);
kothakarWebRouter.post("/search", kothakar.searchKotahkar);

// Mobile routes

// Shared routes
