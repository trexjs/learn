import { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

import { resError, resSuccess } from "../../../shared/utils/response";
import Admin from "../../../models/Admin";
import Manager from "../../../models/Manager";
import Cluster from "../../../models/Cluster";

// @desc      Admin onboards a Manager
// @route     POST /api/v1/admin/assign-manager-to-clusters
// @access    Web
// export const assignManagersToClusters = async (req: Request, res: Response) => {
//   try {
//     const { admin_id, manager_id, clusters } = req.body;
//     const errorList = [];

//     if (!admin_id) {
//       errorList.push("admin_id");
//     }
//     if (!manager_id) {
//       errorList.push("manager_id");
//     }
//     if (!clusters) {
//       errorList.push("clusters");
//     }

//     if (errorList.length > 0) {
//       return res.status(400).json({
//         status: false,
//         message: `Missing ${errorList}`,
//       });
//     }

//     const acs: string[] = [];
//     if (req.body.clusters) {
//       if (req.body.clusters.length > 0) {
//         req.body.clusters.map((eachAssociatation: any) => {
//           acs.push(eachAssociatation.cluster_id);
//         });
//       }
//     }
//     const adminExist = await Admin.findById(admin_id);
//     if (!adminExist) {
//       return res.status(400).json({
//         status: false,
//         message: `Admin does not exist`,
//       });
//     }

//     // To add obj into an array

//     const result = await Manager.findOneAndUpdate(
//       { admin_id: Object(admin_id) },
//       {
//         $push: {
//           clusters: acs,
//         },
//       },
//       { new: true }
//     );
//     const updatedResult = await Cluster.findOneAndUpdate(
//       { admin_id: Object(admin_id) },
//       {
//         $push: {
//           associated_managers: acs,
//         },
//       },
//       { new: true }
//     );

//     if (result && updatedResult) {
//       res.status(200).json({
//         status: true,
//         message: "Successfully added ..",
//         manager: result,
//       });
//     } else {
//       return resError(res, 400, "Failed to update");
//     }
//   } catch (error) {
//     console.log(error);
//     return resError(res, StatusCodes.BAD_REQUEST, ReasonPhrases.BAD_REQUEST);
//   }
// };

export const assignManagersToClusters = async (req: Request, res: Response) => {
  try {
    const { admin_id, manager_id, clusters } = req.body;
    const errorList = [];

    if (!admin_id) {
      errorList.push("admin_id");
    }
    if (!manager_id) {
      errorList.push("manager_id");
    }
    if (!clusters || clusters.length === 0) {
      errorList.push("clusters");
    }

    if (errorList.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing ${errorList.join(", ")}`,
      });
    }

    const adminExist = await Admin.findById(admin_id);
    if (!adminExist) {
      return res.status(400).json({
        status: false,
        message: `Admin does not exist`,
      });
    }

    // Update Manager document
    const updatedManager = await Manager.findByIdAndUpdate(
      manager_id,
      { $addToSet: { associated_clusters: clusters } }, // Add clusters to the existing ones, avoiding duplicates
      { new: true }
    );

    if (!updatedManager) {
      return res.status(400).json({
        status: false,
        message: `Failed to update manager with ID ${manager_id}`,
      });
    }

    // Update Cluster documents
    const updatedClusters = await Cluster.updateMany(
      { _id: { $in: clusters } }, // Find clusters by their IDs
      { $addToSet: { associated_managers: manager_id } }, // Add manager_id to associated_managers array, avoiding duplicates
      { new: true }
    );

    if (!updatedClusters) {
      return res.status(400).json({
        status: false,
        message: `Failed to update clusters`,
      });
    }

    res.status(200).json({
      status: true,
      message: "Successfully added manager to clusters",
      manager: updatedManager,
      // clusters: updatedClusters,
    });
  } catch (error) {
    console.error(error);
    return res.status(400).json({
      status: false,
      message: "An error occurred",
    });
  }
};
