import { Request, Response } from "express";

import { resError } from "../../../shared/utils/response";
import Subscriber from "../../../models/Subscriber";

// @desc      Get list of all Subscribers
// @route     GET /get-all
// @plateform Mobile
// @access    Admin
export const getAllActiveSubscribers = async (req: Request, res: Response) => {
  try {
    let limit = 5;
    if (req.query.limit) {
      limit = Number(req.query.limit);
    }
    const page = Number(req.query.page) || 1;
    const skip = (page - 1) * limit;

    const subscribersData = await Subscriber.find({
      status: "ACTIVE",
    })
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
  } catch (error) {
    return resError(res, 500, error);
  }
};
