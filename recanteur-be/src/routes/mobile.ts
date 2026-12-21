import express from "express";

import { subscriberMobileRouter } from "../modules/subscriber/router";
import { managerMobileRouter } from "../modules/manager/router";
import { adminMobileRouter } from "../modules/admin/router";
import { kothakarMobileRouter } from "../modules/kothakar/router";
import { checkBearerToken } from "../shared/middlewares/auth";

// Root Router for mobile routes
export const mobileRouter = express.Router();

mobileRouter.use("/admin", checkBearerToken, adminMobileRouter);
mobileRouter.use("/manager", checkBearerToken, managerMobileRouter);
mobileRouter.use("/kothakar", checkBearerToken, kothakarMobileRouter);
mobileRouter.use("/subscriber", checkBearerToken, subscriberMobileRouter);
