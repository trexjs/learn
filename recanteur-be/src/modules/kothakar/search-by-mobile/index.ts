import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { resError } from "../../../shared/utils/response";
import Kothakar from "../../../models/Kothakar";

// @desc      Get list of all kotahkar
// @route     POST /kotahkar/search?page=1&limit=10
// @plateform Web
// @access    Admin
export const searchKotahkar = async (req: Request, res: Response) => {
  try {
    const { searchTerm } = req.body;

    if (!searchTerm) {
      return resError(res, StatusCodes.BAD_REQUEST, "Search term is required.");
    }

    // Define a regex pattern to perform case-insensitive search
    const searchRegex = new RegExp(searchTerm as string, "i");

    // Search for kothakar by name or mobile number
    const kothakarData = await Kothakar.find({
      $or: [{ name: searchRegex }, { mobile: searchRegex }],
    });

    if (!kothakarData || kothakarData.length === 0) {
      return resError(
        res,
        StatusCodes.NOT_FOUND,
        "No kothakar found for the search term."
      );
    }

    return res
      .status(StatusCodes.OK)
      .json({ status: true, data: kothakarData });
  } catch (error) {
    return resError(
      res,
      StatusCodes.INTERNAL_SERVER_ERROR,
      "Internal server error."
    );
  }
};
