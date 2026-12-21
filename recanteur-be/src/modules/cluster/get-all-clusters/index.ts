import { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

import { resError } from "../../../shared/utils/response";
import Cluster from "../../../models/Cluster";

// @desc      Get list of all clusters
// @route     GET /cluster/get-all
// @plateform Web
// @access    Admin

export const getAllClusters = async (req: Request, res: Response) => {
  try {
    let limit = 5;
    if (req.query.limit) {
      limit = Number(req.query.limit);
    }
    const page = Number(req.query.page) || 1;
    const skip = (page - 1) * limit;
    const status = req.query.status || "ACTIVE";

    if (status !== "ACTIVE" && status !== "INACTIVE") {
      return resError(
        res,
        StatusCodes.BAD_REQUEST,
        "Status must be either 'ACTIVE' or 'INACTIVE'."
      );
    }

    const clusterData = await Cluster.find({ status })
      // .populate("associated_managers.cluster_id")
      // .populate("associated_managers)
      .populate({
        path: "associated_managers",
        select: "-password",
        populate: {
          path: "associated_clusters", // Replace "nestedArrayField" with the actual name of the array field containing ObjectIDs
          model: "Cluster", // Replace "ModelName" with the name of the model you want to populate
        },
      })
      .populate({
        path: "associated_kothakars",
        select: "-password",
      })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    if (!clusterData || clusterData === null) {
      return resError(res, StatusCodes.NOT_FOUND, ReasonPhrases.NOT_FOUND);
    }

    const totalClusters = await Cluster.countDocuments({ status: "ACTIVE" });

    return res
      .status(StatusCodes.OK)
      .json({ status: true, meta: totalClusters, data: clusterData });
  } catch (error) {
    return resError(res, StatusCodes.BAD_REQUEST, ReasonPhrases.BAD_REQUEST);
  }
};
