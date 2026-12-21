import express from "express";

import * as admin from "./controller";
import { imageUpload } from "../../shared/middlewares/imageUpload";
import { checkBearerToken } from "../../shared/middlewares/auth";

export const adminWebRouter = express.Router();
export const adminMobileRouter = express.Router();
export const adminSharedRouter = express.Router();

const folders = {
  photo: "profile", // db-value : folder
};

// Public route

adminWebRouter.post("/onboard", imageUpload(folders), admin.onboardAdmin);

// Web routes
adminWebRouter.get("/profile", checkBearerToken, admin.getAdminProfile);
adminWebRouter.get("/get-all", checkBearerToken, admin.getAllAdmins);
