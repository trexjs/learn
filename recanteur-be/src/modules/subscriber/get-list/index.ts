/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response, NextFunction } from "express";

import asyncHandler from "../../../shared/middlewares/async";
import { resError } from "../../../shared/utils/response";
import Subscriber from "../../../models/Subscriber";

// @desc      Get list of all Subscribers
// @route     GET /get-all
// @plateform Mobile
// @access    Admin
export const getAllSubscribers = asyncHandler(
  async (req: Request, res: Response, next: NextFunction) => {
    let limit = 5;
    if (req.query.limit) {
      limit = Number(req.query.limit);
    }
    const page = Number(req.query.page) || 1;
    const skip = (page - 1) * limit;

    const subscribersData = await Subscriber.find()
      .select("-password")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    if (!subscribersData || subscribersData === null) {
      return resError(res, 400, "no data");
    }
    const totalSubscribers = await Subscriber.count();

    return res
      .status(200)
      .json({ status: false, meta: totalSubscribers, data: subscribersData });
  }
);
