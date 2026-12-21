import { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";
import Cluster from "../../../models/Cluster";
import { resError } from "../../../shared/utils/response";

// @desc      Disable active cluster via status
// @route     PUT /cluster/disable
// @access    Web
export const disableCluster = async (req: Request, res: Response) => {
  try {
    const { cluster_id } = req.body;
    const errorList = [];

    if (!cluster_id) {
      errorList.push("cluster_id");
    }

    if (errorList.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing ${errorList}`,
      });
    }

    const clusterExist = await Cluster.findById(cluster_id);
    if (!clusterExist) {
      return res.status(400).json({
        status: false,
        message: `Cluster with id ${cluster_id} does not exist`,
      });
    }

    const result = await Cluster.findByIdAndUpdate(
      cluster_id,
      { status: "INACTIVE" },
      { new: true }
    );

    if (result) {
      res.status(200).json({
        status: true,
        message: `Disabled the manager with id ${cluster_id} ..`,
        manager: result,
      });
    } else {
      return resError(res, 400, "Failed to update");
    }
  } catch (error) {
    console.log(error);
    return resError(res, StatusCodes.BAD_REQUEST, ReasonPhrases.BAD_REQUEST);
  }
};
