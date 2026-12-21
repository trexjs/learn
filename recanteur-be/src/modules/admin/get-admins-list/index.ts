import { Request, Response, NextFunction } from "express";
import asyncHandler from "../../../shared/middlewares/async";
import { resError } from "../../../shared/utils/response";

import Admin from "../../../models/Admin";

// @desc      Get Admin profile
// @route     GET /profile
// @plateform Web
// @access    Admin

export const getAllAdmins = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    let limit = 5;
    if (req.query.limit) {
      limit = Number(req.query.limit);
    }
    const page = Number(req.query.page) || 1;
    const skip = (page - 1) * limit;

    const adminData = await Admin.find()
      .select("-password")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    if (!adminData || adminData === null) {
      return resError(res, 400, "no data");
    }
    const totalAdmins = await Admin.count();

    return res
      .status(200)
      .json({ status: true, meta: totalAdmins, data: adminData });
  }
);
