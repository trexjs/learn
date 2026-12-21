import { Request, Response } from "express";
import { StatusCodes } from "http-status-codes";

import { resError } from "../../../shared/utils/response";
import Cluster from "../../../models/Cluster";

// @desc      Get list of all clusters
// @route     POST /cluster/search
// @plateform Web
// @access    Admin

export const searchClusters = async (req: Request, res: Response) => {
  try {
    const { searchTerm } = req.body;

    if (!searchTerm) {
      return resError(res, StatusCodes.BAD_REQUEST, "Search term is required.");
    }

    // Define a regex pattern to perform case-insensitive search
    const searchRegex = new RegExp(searchTerm as string, "i");

    // Search for clusters by name or mobile number
    const clusterData = await Cluster.find({
      $or: [{ name: searchRegex }, { contact_person_name: searchRegex }],
    });

    // Perform search by name or mobile number
    // const clusters = await Cluster.find({
    //   $or: [
    //     { name: { $regex: searchTerm, $options: "i" } }, // Case-insensitive search by name
    //     { contact_person_name: { $regex: searchTerm, $options: "i" } }, // Case-insensitive search by mobile number
    //   ],
    // });

    if (!clusterData || clusterData.length === 0) {
      return resError(
        res,
        StatusCodes.NOT_FOUND,
        "No clusters found for the search term."
      );
    }

    return res.status(StatusCodes.OK).json({ status: true, data: clusterData });
  } catch (error) {
    return resError(
      res,
      StatusCodes.INTERNAL_SERVER_ERROR,
      "Internal server error."
    );
  }
};
