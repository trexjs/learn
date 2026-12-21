import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { resError } from "../../../shared/utils/response";
import Manager from "../../../models/Manager";

// @desc      Get list of all clusters
// @route     POST /manager/search
// @plateform Web
// @access    Admin

export const searchManager = async (req: Request, res: Response) => {
  try {
    const { searchTerm } = req.body;

    if (!searchTerm) {
      return resError(res, StatusCodes.BAD_REQUEST, "Search term is required.");
    }

    // Define a regex pattern to perform case-insensitive search
    const searchRegex = new RegExp(searchTerm as string, "i");

    // Search for clusters by name or mobile number
    const managerData = await Manager.find({
      $or: [{ name: searchRegex }, { mobile: searchRegex }],
    });

    if (!managerData || managerData.length === 0) {
      return resError(
        res,
        StatusCodes.NOT_FOUND,
        "No manager found for the search term."
      );
    }

    return res.status(StatusCodes.OK).json({ status: true, data: managerData });
  } catch (error) {
    return resError(
      res,
      StatusCodes.INTERNAL_SERVER_ERROR,
      "Internal server error."
    );
  }
};
