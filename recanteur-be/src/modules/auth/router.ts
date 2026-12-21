import express from "express";

import Subscriber from "../../models/Subscriber";
import Manager from "../../models/Manager";
import Admin from "../../models/Admin";
import Kothakar from "../../models/Kothakar";

import { UserRoles } from "../../shared/constants/enums";
import { userLogin, userRefreshToken } from "./controller";

export const authRouter = express.Router();

authRouter.post("/admin/login", userLogin(Admin, UserRoles.Admin));
authRouter.post("/admin/token", userRefreshToken(UserRoles.Admin));

authRouter.post("/manager/login", userLogin(Manager, UserRoles.Manager));
authRouter.post("/manager/token", userRefreshToken(UserRoles.Manager));

authRouter.post("/kothakar/login", userLogin(Kothakar, UserRoles.Kothakar));
authRouter.post("/kothakar/token", userRefreshToken(UserRoles.Kothakar));

authRouter.post(
  "/subscriber/login",
  userLogin(Subscriber, UserRoles.Subscriber)
);
authRouter.post("/subscriber/token", userRefreshToken(UserRoles.Subscriber));
