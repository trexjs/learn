import { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

import { resError } from "../../../shared/utils/response";
import Cluster from "../../../models/Cluster";

// @desc      Get list of all clusters
// @route     GET /cluster/all
// @plateform Web
// @access    Admin

export const getClustersList = async (req: Request, res: Response) => {
  try {
    const clusterData = await Cluster.find({ status: "ACTIVE" })
      .select("name _id")
      .sort({ createdAt: -1 });

    if (!clusterData || clusterData === null) {
      return resError(res, StatusCodes.NOT_FOUND, ReasonPhrases.NOT_FOUND);
    }

    return res.status(StatusCodes.OK).json({ status: true, data: clusterData });
  } catch (error) {
    return resError(res, StatusCodes.BAD_REQUEST, ReasonPhrases.BAD_REQUEST);
  }
};
