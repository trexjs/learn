import { Request, Response, NextFunction } from "express";

import asyncHandler from "../../../shared/middlewares/async";
import { resError } from "../../../shared/utils/response";
import Kothakar from "../../../models/Kothakar";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

// @desc      Get list of all kotahkars
// @route     GET /kotahkars/get-all
// @plateform Web
// @access    Admin
export const getAllKotahkars = async (req: Request, res: Response) => {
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
        "Search term must be either 'ACTIVE' or 'INACTIVE'."
      );
    }

    const kothakars = await Kothakar.find({ status })
      .select("-password")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    if (!kothakars || kothakars === null) {
      return resError(res, StatusCodes.NOT_FOUND, ReasonPhrases.NOT_FOUND);
    }

    const totalKothakars = await Kothakar.countDocuments({ status: "ACTIVE" });

    return res
      .status(StatusCodes.OK)
      .json({ status: true, meta: totalKothakars, data: kothakars });
  } catch (error) {
    console.log("error", error);
    return resError(res, StatusCodes.BAD_REQUEST, ReasonPhrases.BAD_REQUEST);
  }
};

// export const getAllKotahkars = asyncHandler(
//   async (req: Request, res: any, next: NextFunction) => {
//     res.status(200).json(res.advancedResults);
//   }
// );
