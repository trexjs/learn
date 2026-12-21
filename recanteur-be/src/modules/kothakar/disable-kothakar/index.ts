import { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

import { resError } from "../../../shared/utils/response";
import Manager from "../../../models/Manager";
import Kotahkar from "../../../models/Kothakar";

// @desc      Disable active manager via status
// @route     PUT /manager/disable
// @access    Web
export const disableKotahkar = async (req: Request, res: Response) => {
  try {
    const { kotahkar_id } = req.body;
    const errorList = [];

    if (!kotahkar_id) {
      errorList.push("kotahkar_id");
    }

    if (errorList.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing ${errorList}`,
      });
    }

    const kotahkarExist = await Kotahkar.findById(kotahkar_id);
    if (!kotahkarExist) {
      return res.status(400).json({
        status: false,
        message: `Kotahkar with id ${kotahkar_id} does not exist`,
      });
    }

    const result = await Manager.findByIdAndUpdate(
      kotahkar_id,
      { status: "INACTIVE" },
      { new: true }
    );

    if (result) {
      res.status(200).json({
        status: true,
        message: `Disabled the manager with id ${kotahkar_id} ..`,
        manager: result,
      });
    } else {
      return resError(res, 400, "Failed to update");
    }
  } catch (error) {
    console.log(error);
    return resError(res, StatusCodes.BAD_REQUEST, ReasonPhrases.BAD_REQUEST);
  }
};
