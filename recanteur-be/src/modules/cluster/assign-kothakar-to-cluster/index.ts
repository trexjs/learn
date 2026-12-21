import { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

import { resError, resSuccess } from "../../../shared/utils/response";
import Admin from "../../../models/Admin";
import Manager from "../../../models/Manager";
import Cluster from "../../../models/Cluster";
import Kothakar from "../../../models/Kothakar";

// @desc      Admin onboards a Manager
// @route     POST /api/v1/admin/assign-manager-to-clusters
// @access    Web
export const assignKothakarToCluster = async (req: Request, res: Response) => {
  try {
    const { manager_id, cluster_id, kothakar_id } = req.body;
    const errorList = [];

    if (!manager_id) {
      errorList.push("manager_id");
    }
    if (!cluster_id) {
      errorList.push("cluster_id");
    }
    if (!kothakar_id) {
      errorList.push("kothakar_id");
    }

    if (errorList.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing ${errorList}`,
      });
    }

    const managerExist = await Manager.findById(manager_id);
    if (!managerExist) {
      return res.status(400).json({
        status: false,
        message: `Manager does not exist`,
      });
    }

    const clusterExist = await Cluster.findById(cluster_id);
    if (!clusterExist) {
      return res.status(400).json({
        status: false,
        message: `Cluster does not exist`,
      });
    }

    const kothakarExist = await Kothakar.findById(kothakar_id);
    if (!kothakarExist) {
      return res.status(400).json({
        status: false,
        message: `Kothakar does not exist`,
      });
    }

    // To add obj into an array

    const result = await Manager.findOneAndUpdate(
      { _id: Object(manager_id) },
      {
        $push: {
          // associated_kotahkars: [Object(cluster_id)],
          associated_kotahkars: { kotahkar_id: Object(cluster_id) },
        },
      },
      { new: true }
    );
    const updatedResult = await Cluster.findOneAndUpdate(
      { _id: Object(cluster_id) },
      {
        $push: {
          associated_kotahkars: { kothakar_id },
        },
      },
      { new: true }
    );

    if (result && updatedResult) {
      res.status(200).json({
        status: true,
        message: "Successfully added ..",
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
