import express from "express";

import { managerWebRouter } from "../modules/manager/router";
import { kothakarWebRouter } from "../modules/kothakar/router";
import { adminWebRouter } from "../modules/admin/router";
import { clusterWebRouter } from "../modules/cluster/router";
import { subscriberWebRouter } from "../modules/subscriber/router";
import { checkBearerToken } from "../shared/middlewares/auth";

// Root Web for shared routes
export const webRouter = express.Router();

webRouter.use("/admin", adminWebRouter);
webRouter.use("/cluster", checkBearerToken, clusterWebRouter);
webRouter.use("/manager", checkBearerToken, managerWebRouter);
webRouter.use("/kothakar", checkBearerToken, kothakarWebRouter);
webRouter.use("/subscriber", checkBearerToken, subscriberWebRouter);

function availableRoutesString() {
  return clusterWebRouter.stack
    .filter((r) => r.route)
    .map(
      (r) =>
        //   console.log("RR", r);
        Object.keys(r.route.methods)[0]
          .toUpperCase()
          .padEnd(7) + r.route.path
    )
    .join("\n");
}

console.log(availableRoutesString());
