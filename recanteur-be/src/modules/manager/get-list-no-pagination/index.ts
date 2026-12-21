import { Request, Response } from "express";
import { resError } from "../../../shared/utils/response";

import Manager from "../../../models/Manager";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

// @desc      Get list of all managers
// @route     GET /managers/all
// @plateform Web
// @access    Admin
export const getManagersList = async (req: Request, res: Response) => {
  try {
    const managers = await Manager.find({ status: "ACTIVE" })
      .select("name _id")
      .sort({ createdAt: -1 });

    if (!managers || managers === null) {
      return resError(res, StatusCodes.NOT_FOUND, ReasonPhrases.NOT_FOUND);
    }

    return res.status(StatusCodes.OK).json({ status: true, data: managers });
  } catch (error) {
    console.log(error);
    return resError(res, StatusCodes.BAD_REQUEST, ReasonPhrases.BAD_REQUEST);
  }
};
