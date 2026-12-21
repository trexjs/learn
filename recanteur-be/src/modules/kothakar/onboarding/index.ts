import { Request, Response } from "express";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);
dayjs.extend(timezone);

import { resError, resSuccess } from "../../../shared/utils/response";
import Kotahkar from "../../../models/Kothakar";
import { StatusCodes, ReasonPhrases, getReasonPhrase } from "http-status-codes";
import Manager from "../../../models/Manager";
import Cluster from "../../../models/Cluster";

// @desc      Admin onboards a Kotahkar
// @route     POST /api/v1/onboard/kotahkar
// @access    Web
export const onboardKotahkar = async (req: Request, res: Response) => {
  try {
    const {
      name,
      gender,
      mobile,
      email,
      status,
      dob,
      password,
      confirm_password,
      cluster_id,
      manager_id,
    } = req.body;

    const photoData = req.file as Express.MulterS3.File;
    const errorList = [];

    if (!name) {
      errorList.push("name");
    }
    if (!gender) {
      errorList.push("gender");
    }
    if (!email) {
      errorList.push("email");
    }
    if (!dob) {
      errorList.push("Date of birth");
    }
    if (!mobile) {
      errorList.push("Phone Number");
    }
    if (!photoData) {
      errorList.push("Photo");
    }
    if (!password) {
      errorList.push("Password");
    }
    if (!confirm_password) {
      errorList.push("Confirm Password");
    }
    if (!cluster_id) {
      errorList.push("cluster_id");
    }
    if (!status) {
      errorList.push("status");
    }
    if (!manager_id) {
      errorList.push("manager_id");
    }

    if (errorList.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing ${errorList}`,
      });
    }

    const checkClusterExists = await Cluster.findById(cluster_id);
    if (!checkClusterExists) {
      return res.status(400).json({
        status: false,
        message: "Cluster does not exist",
      });
    }
    const checkManagerExists = await Manager.findById(manager_id);
    if (!checkManagerExists) {
      return res.status(400).json({
        status: false,
        message: "Manager does not exist",
      });
    }

    const kothakar = new Kotahkar({
      cluster_id,
      manager_id,
      name,
      gender,
      dob,
      email,
      photo:
        typeof req.file !== "undefined"
          ? photoData.location // (req.file as Express.MulterS3.File).location
          : "",
      mobile,
      password,
    });

    const newKothakar = await kothakar.save();
    if (newKothakar) {
      const result = await Cluster.findOneAndUpdate(
        { _id: Object(cluster_id) },
        {
          $push: {
            associated_kothakars: newKothakar._id,
          },
        },
        { new: true }
      );
      if (result) {
        return resSuccess(
          res,
          StatusCodes.CREATED,
          ReasonPhrases.CREATED,
          newKothakar
        );
      } else {
        return resError(
          res,
          StatusCodes.BAD_REQUEST,
          "Failed to add Kothakar to cluster"
        );
      }
    } else {
      return resError(res, StatusCodes.BAD_REQUEST, "Onboarding failed");
    }
  } catch (error) {
    console.log("error", error);
    return resError(res, StatusCodes.BAD_REQUEST, ReasonPhrases.BAD_REQUEST);
  }
};
