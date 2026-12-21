import { Request, Response, NextFunction } from "express";
import asyncHandler from "../../../shared/middlewares/async";
import { resError } from "../../../shared/utils/response";

import Admin from "../../../models/Admin";

// @desc      Get Admin profile
// @route     GET /profile
// @plateform Web
// @access    Admin

export const getAdminProfile = asyncHandler(
  async (req: Request, res: Response) => {
    const { id }: any = req.query;

    if (!id) {
      return resError(res, 400, "Pass the id");
    }
    const adminData = await Admin.findById({ _id: id }).select("-password");

    if (!adminData || adminData === null) {
      return resError(res, 400, "no data");
    }

    return res.status(200).json({ status: true, data: adminData });
  }
);
