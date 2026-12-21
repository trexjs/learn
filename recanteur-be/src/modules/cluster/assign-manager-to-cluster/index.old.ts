import { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

import { resError, resSuccess } from "../../../shared/utils/response";
import Admin from "../../../models/Admin";
import Manager from "../../../models/Manager";
import Cluster from "../../../models/Cluster";

// @desc      Admin onboards a Manager
// @route     POST /api/v1/admin/assign-manager-to-clusters
// @access    Web
export const assignManagersToClusters = async (req: Request, res: Response) => {
  try {
    const { admin_id, associated_managers } = req.body;
    const errorList = [];

    if (!admin_id) {
      errorList.push("admin_id");
    }
    if (!associated_managers) {
      errorList.push("associated_managers");
    }

    if (errorList.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing ${errorList}`,
      });
    }

    let acs: any = {};
    if (req.body.associated_managers) {
      if (req.body.associated_managers.length > 0) {
        req.body.associated_managers.map((eachAssociatation: any) => {
          acs = {
            cluster_id: eachAssociatation.cluster_id,
            manager_id: eachAssociatation.manager_id,
          };
        });
      }
    }
    const adminExist = await Admin.findById(admin_id);
    if (!adminExist) {
      return res.status(400).json({
        status: false,
        message: `Admin does not exist`,
      });
    }

    // To add obj into an array

    const result = await Manager.findOneAndUpdate(
      { admin_id: Object(admin_id) },
      {
        $push: {
          associated_clusters: acs,
        },
      },
      { new: true }
    );
    const updatedResult = await Cluster.findOneAndUpdate(
      { admin_id: Object(admin_id) },
      {
        $push: {
          associated_managers: acs,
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
