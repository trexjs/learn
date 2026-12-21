/* eslint-disable @typescript-eslint/no-var-requires */
/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response } from "express";
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);
dayjs.extend(timezone);

import asyncHandler from "../../../shared/middlewares/async";
import { resError, resSuccess } from "../../../shared/utils/response";
import Subscriber from "../../../models/Subscriber";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

// @desc      Admin onboards a Manager
// @route     POST /api/v1/manager
// @access    Web
export const onboardSubscriber = asyncHandler(
  async (req: Request, res: Response) => {
    const { name, gender, mobile, email, password, confirm_password } =
      req.body;
    // const { originalname }: Express.Multer.File = req.file;
    const picture = req.files;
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
      errorList.push("Confirm Password");
    }
    // if (!picture) {
    //   errorList.push("Picture");
    // }

    if (errorList.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing ${errorList}`,
      });
    }

    if (password !== confirm_password) {
      return res.status(400).json({
        status: false,
        message: `Passwords dont match`,
      });
    }

    const mobileExist = await Subscriber.findOne({
      mobile,
    });
    if (mobileExist) {
      return res.status(400).json({
        status: false,
        message: `Mobile number already registerd`,
      });
    }

    const createdDate = dayjs().tz("Asia/Kolkata").format("YYYY-MM-DD");
    const newSubscriber = new Subscriber({
      name,
      gender,
      email,
      mobile,
      createdDate,
      password,
      picture:
        typeof req.file !== "undefined"
          ? (req.file as Express.MulterS3.File).location
          : "",
    });

    await newSubscriber.save();
    return resSuccess(
      res,
      StatusCodes.CREATED,
      ReasonPhrases.CREATED,
      newSubscriber
    );
  }
);
