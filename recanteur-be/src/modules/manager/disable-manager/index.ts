import { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";
import Manager from "../../../models/Manager";
import { resError } from "../../../shared/utils/response";

// @desc      Disable active manager via status
// @route     PUT /manager/disable
// @access    Web
export const disableManager = async (req: Request, res: Response) => {
  try {
    const { manager_id } = req.body;
    const errorList = [];

    if (!manager_id) {
      errorList.push("manager_id");
    }

    if (errorList.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing ${errorList}`,
      });
    }

    const managerExist = await Manager.findById(manager_id);
    if (!managerExist) {
      return res.status(400).json({
        status: false,
        message: `Manager with id ${manager_id} does not exist`,
      });
    }

    const result = await Manager.findByIdAndUpdate(
      manager_id,
      { status: "INACTIVE" },
      { new: true }
    );

    if (result) {
      res.status(200).json({
        status: true,
        message: `Disabled the manager with id ${manager_id} ..`,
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
