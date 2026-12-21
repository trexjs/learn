/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response, NextFunction } from "express";
import asyncHandler from "../../../shared/middlewares/async";

import { resError } from "../../../shared/utils/response";

import Manager from "../../../models/Manager";
import Cluster from "../../../models/Cluster";

// @desc      Get list of all kotahkar
// @route     GET /kotahkar/get-all
// @plateform Web
// @access    Admin

export const getClusterById = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    const { cluster_id }: any = req.query;

    if (!cluster_id) {
      return resError(res, 400, "cluster id is missing");
    }
    const clusterData = await Cluster.findById({ _id: cluster_id });

    if (!clusterData || clusterData === null) {
      return resError(res, 400, "no data");
    }

    return res.status(200).json({ status: true, data: clusterData });
  }
);
