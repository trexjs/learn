import { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";
import { resError } from "../../../shared/utils/response";
import Subscriber from "../../../models/Subscriber";

// @desc      Disable active manager via status
// @route     PUT /subscriber/disable
// @access    Web
export const disableSubscriber = async (req: Request, res: Response) => {
  try {
    const { subscriber_id } = req.body;

    if (!subscriber_id) {
      return res.status(400).json({
        status: false,
        message: `Missing subscriber_id`,
      });
    }

    const subscriber = await Subscriber.findById(subscriber_id);
    if (!subscriber) {
      return res.status(400).json({
        status: false,
        message: `Subscriber with id ${subscriber_id} does not exist`,
      });
    }
    if (subscriber.status === "INACTIVE") {
      return res.status(400).json({
        status: false,
        message: `Subscriber already disabled`,
      });
    }

    const result = await Subscriber.findByIdAndUpdate(
      subscriber_id,
      { status: "INACTIVE" },
      { new: true }
    );

    if (result) {
      res.status(200).json({
        status: true,
        message: `Disabled the subscriber with id ${subscriber_id} ..`,
      });
    } else {
      return resError(res, 400, "Failed to update");
    }
  } catch (error) {
    console.log(error);
    return resError(res, StatusCodes.BAD_REQUEST, ReasonPhrases.BAD_REQUEST);
  }
};
