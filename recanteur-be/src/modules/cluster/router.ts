import express from "express";

import * as cluster from "./controller";
import { imageUpload } from "../../shared/middlewares/imageUpload";
import { imageOldUpload } from "../../shared/middlewares/imageUpload.old";

export const clusterWebRouter = express.Router();

const folders = {
  // db-value : folder
  logo: "logo",
};

// Web routes
clusterWebRouter.get("/id", cluster.getClusterById);
clusterWebRouter.get("/get-all", cluster.getAllClusters);
clusterWebRouter.get("/all", cluster.getClustersList);
clusterWebRouter.post("/search", cluster.searchClusters);

// clusterWebRouter.post("/create", imageOldUpload.none(), cluster.createCluster);
clusterWebRouter.post("/create", imageUpload(folders), cluster.createCluster);
clusterWebRouter.post(
  "/assign-manager-to-clusters",
  cluster.assignManagersToClusters
);
clusterWebRouter.post(
  "/assign-kothakar-to-cluster",
  cluster.assignKothakarToCluster
);
clusterWebRouter.put("/disable", cluster.disableCluster);
