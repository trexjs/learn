import { Request, Response } from "express";
import asyncHandler from "../../../shared/middlewares/async";
import { resError } from "../../../shared/utils/response";
import Manager from "../../../models/Manager";

// @desc      Get kotahkar profile
// @route     GET /kotahkar/profile
// @plateform Web
// @access    Admin

export const getManagerProfile = asyncHandler(
  async (req: Request, res: Response) => {
    const { id }: any = req.query;

    if (!id) {
      return resError(res, 400, "Pass the id");
    }
    const managerData = await Manager.findById({ _id: id }).select("-password");

    if (!managerData || managerData === null) {
      return resError(res, 400, `There is no manager with this id ${id}`);
    }

    return res.status(200).json({ status: true, data: managerData });
  }
);
