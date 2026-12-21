import { Request, Response } from "express";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);
dayjs.extend(timezone);

import asyncHandler from "../../../shared/middlewares/async";
import Manager from "../../../models/Manager";
import Admin from "../../../models/Admin";
import { resError, resSuccess } from "../../../shared/utils/response";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

// @desc      Admin onboards a Manager
// @route     POST /api/v1/manager

export const onboardManager = async (req: Request, res: Response) => {
  try {
    const {
      confirm_password,
      name,
      gender,
      mobile,
      email,
      password,
      status,
      admin_id,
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
    if (!mobile) {
      errorList.push("Phone Number");
    }
    if (!password) {
      errorList.push("Password");
    }
    if (!confirm_password) {
      errorList.push("confirm_password");
    }
    if (!photoData) {
      errorList.push("photo");
    }
    if (!status) {
      errorList.push("Status");
    }
    if (!admin_id) {
      errorList.push("admin id");
    }

    if (errorList.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing ${errorList}`,
      });
    }

    const checkMobileExist = await Manager.findOne({ mobile });
    if (checkMobileExist) {
      return res.status(400).json({
        status: false,
        message: "Mobile number is already registered",
      });
    }

    const checkAdminExistence = await Admin.findById(admin_id);
    if (!checkAdminExistence) {
      return res.status(400).json({
        status: false,
        message: "Admin does not exist",
      });
    }
    if (password !== confirm_password) {
      return res.status(400).json({
        status: false,
        message: `Passwords dont match`,
      });
    }
    const newManager = new Manager({
      admin_id,
      name,
      gender,
      email,
      mobile,
      password,
      status,
      photo: typeof req.file !== "undefined" ? photoData.location : "",
    });

    await newManager.save();
    return resSuccess(
      res,
      StatusCodes.CREATED,
      ReasonPhrases.CREATED,
      newManager
    );
  } catch (error) {
    console.log(error);
    return resError(
      res,
      StatusCodes.INTERNAL_SERVER_ERROR,
      ReasonPhrases.INTERNAL_SERVER_ERROR
    );
  }
};
