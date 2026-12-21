/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Request, Response } from "express";

import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);
dayjs.extend(timezone);

import { resError, resSuccess } from "../../../shared/utils/response";
import Admin from "../../../models/Admin";
import Cluster from "../../../models/Cluster";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

// @desc      Admin creates a cluster
// @route     POST /api/v1/cluster
// @access    Web
export const createCluster = async (req: Request, res: Response) => {
  try {
    const {
      name,
      mobile,
      location,
      contact_person_name,
      status,
      expiry_plan,
      admin_id,
    } = req.body;
    const logoData = req.file as Express.MulterS3.File;
    const errorList = [];

    if (!name) {
      errorList.push("name");
    }
    if (!logoData) {
      errorList.push("logo");
    }
    if (!location) {
      errorList.push("location");
    }
    if (!mobile) {
      errorList.push("Phone Number");
    }
    if (!contact_person_name) {
      errorList.push("Contact Person Name");
    }
    if (!admin_id) {
      errorList.push("Admin Id");
    }
    if (!status) {
      errorList.push("status");
    }
    if (!expiry_plan) {
      errorList.push("expiry plan");
    }

    if (errorList.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing ${errorList}`,
      });
    }

    const checkclusterExist = await Cluster.findOne({ mobile });
    if (checkclusterExist) {
      return res.status(400).json({
        status: false,
        message: "Mobile number already associated with other cluster.",
      });
    }

    const checkAdminExist = await Admin.findById({ _id: admin_id });
    if (!checkAdminExist) {
      return res.status(400).json({
        status: false,
        message: "Admin does not exist",
      });
    }

    // Calculate the expiry_date based on the expiry_plan
    const calculatedDate = dayjs()
      .add(expiry_plan, "month")
      .tz("Asia/Kolkata")
      .format("YYYY-MM-DD");

    // Create a new Cluster document
    const newCluster = new Cluster({
      name,
      mobile,
      location,
      contact_person_name,
      status,
      expiry_plan,
      expiry_date: calculatedDate, // Set the calculated expiry_date
      admin_id,
      logo:
        typeof req.file !== "undefined"
          ? logoData.location // (req.file as Express.MulterS3.File).location
          : "https://dhcoreclientimages.s3.ap-south-1.amazonaws.com/acc-be/organization/logo1702273481352bcZxs.png",
    });
    await newCluster.save();
    return resSuccess(
      res,
      StatusCodes.CREATED,
      ReasonPhrases.CREATED,
      newCluster
    );
  } catch (error) {
    console.log("error", error);
    return resError(res, StatusCodes.BAD_REQUEST, ReasonPhrases.BAD_REQUEST);
  }
};
