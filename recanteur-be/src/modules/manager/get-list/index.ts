import { Request, Response } from "express";
import { resError } from "../../../shared/utils/response";

import Manager from "../../../models/Manager";

// @desc      Get list of all managers
// @route     GET /managers
// @plateform Web
// @access    Admin
export const getAllManagers = async (req: Request, res: Response) => {
  try {
    const cluster_id = req.query.cluster_id || "";
    let limit = 5;
    if (req.query.limit) {
      limit = Number(req.query.limit);
    }
    const page = Number(req.query.page) || 1;
    const skip = (page - 1) * limit;

    let query = {};
    if (cluster_id !== "") {
      query = { associated_clusters: cluster_id };
    }

    const managers = await Manager.find(query)
      .select("-password")
      .populate("admin_id")
      .populate("associated_clusters")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    if (!managers || managers === null) {
      return resError(res, 400, "no data");
    }
    const totalManagers = await Manager.countDocuments(query);

    return res
      .status(200)
      .json({ status: false, meta: totalManagers, data: managers });
  } catch (error) {
    console.log(error);
  }
};
