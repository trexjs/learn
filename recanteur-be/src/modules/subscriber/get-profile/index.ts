import { Request, Response } from "express";
import asyncHandler from "../../../shared/middlewares/async";
import { resError } from "../../../shared/utils/response";
import Subscriber from "../../../models/Subscriber";

// @desc      Get subscriber profile
// @route     GET /subscriber/profile
// @plateform Web
// @access    Admin

export const getSubscriberProfile = asyncHandler(
  async (req: Request, res: Response) => {
    const { id }: any = req.query;

    if (!id) {
      return resError(res, 400, "Pass the id");
    }
    const subscriberData = await Subscriber.findById({ _id: id }).select(
      "-password"
    );

    if (!subscriberData || subscriberData === null) {
      return resError(res, 400, `There is no manager with this id ${id}`);
    }

    return res.status(200).json({ status: true, data: subscriberData });
  }
);
