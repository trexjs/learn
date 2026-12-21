import { Request, Response } from "express";
import { ReasonPhrases, StatusCodes } from "http-status-codes";

import { resError, resSuccess } from "../../../shared/utils/response";
import Admin from "../../../models/Admin";

// @desc      Admin onboards a Manager
// @route     POST /api/v1/manager
// @access    Web
export const onboardAdmin = async (req: Request, res: Response) => {
  try {
    const { name, gender, mobile, email, password, confirm_password, status } =
      req.body;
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
    if (!status) {
      errorList.push("Status");
    }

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

    const mobileExist = await Admin.findOne({
      mobile,
    });
    if (mobileExist) {
      return res.status(400).json({
        status: false,
        message: `Mobile number already registerd`,
      });
    }
    const newAdmin = new Admin({
      status,
      name,
      gender,
      email,
      mobile,
      password,
      photo:
        typeof req.file !== "undefined"
          ? (req.file as Express.MulterS3.File).location
          : "",
    });
    console.log("Admin", newAdmin);
    await newAdmin.save();
    return resSuccess(
      res,
      StatusCodes.CREATED,
      ReasonPhrases.CREATED,
      newAdmin
    );
  } catch (error) {
    return resError(res, StatusCodes.BAD_REQUEST, ReasonPhrases.BAD_REQUEST);
  }
};
