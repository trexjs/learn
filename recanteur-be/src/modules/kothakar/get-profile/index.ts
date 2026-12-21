import { Request, Response } from "express";
import asyncHandler from "../../../shared/middlewares/async";
import { resError } from "../../../shared/utils/response";
import Kotahkar from "../../../models/Kothakar";

// @desc      Get kotahkar profile
// @route     GET /kotahkar/profile
// @plateform Web
// @access    Admin

export const getKotahkarProfile = asyncHandler(
  async (req: Request, res: Response) => {
    const { id }: any = req.query;

    if (!id) {
      return resError(res, 400, "Pass the id");
    }
    const kotahkar = await Kotahkar.findById({ _id: id })
      .select("-password")
      .populate("manager_id");

    if (!kotahkar || kotahkar === null) {
      return resError(res, 400, "no data");
    }

    return res.status(200).json({ status: true, data: kotahkar });
  }
);
