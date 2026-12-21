import express from "express";

import * as manager from "./controller";
import { imageUpload } from "../../shared/middlewares/imageUpload";

export const managerMobileRouter = express.Router();
export const managerWebRouter = express.Router();
export const managerSharedRouter = express.Router();

const folders = {
  photo: "profile",
};
// Web routes
managerWebRouter.get("/profile", manager.getManagerProfile);
managerWebRouter.post("/onboard", imageUpload(folders), manager.onboardManager);
managerWebRouter.post("/search", manager.searchManager);
managerWebRouter.get("/get-all", manager.getAllManagers);
managerWebRouter.get("/all", manager.getManagersList);

// Mobile routes

// Shared routes
