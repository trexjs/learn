import express from "express";

import { subscriberSharedRouter } from "../modules/subscriber/router";
import { managerSharedRouter } from "../modules/manager/router";
import { adminSharedRouter } from "../modules/admin/router";
import { kothakarSharedRouter } from "../modules/kothakar/router";
import { checkBearerToken } from "../shared/middlewares/auth";

// Root Router for shared routes
export const sharedRouter = express.Router();

sharedRouter.use("/admin", checkBearerToken, adminSharedRouter);
sharedRouter.use("/manager", checkBearerToken, managerSharedRouter);
sharedRouter.use("/kothakar", checkBearerToken, kothakarSharedRouter);
sharedRouter.use("/subscriber", checkBearerToken, subscriberSharedRouter);
