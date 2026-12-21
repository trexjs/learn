/* eslint-disable @typescript-eslint/ban-ts-comment */

import { Request, Response } from "express";
import { Model } from "mongoose";

import asyncHandler from "../../../shared/middlewares/async";
import { signAccessToken, signRefreshToken } from "../../../shared/utils/jwt";

export const userLogin = (UserModel: Model<any>, userRole: string) => {
  return asyncHandler(async (req: Request, res: Response) => {
    const { mobile, password } = req.body;
    const errorList = [];

    if (!mobile) {
      errorList.push("mobile");
    }
    if (!password) {
      errorList.push("password");
    }

    if (errorList.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing ${errorList}`,
      });
    }

    const user = await UserModel.findOne({
      mobile,
    });
    if (!user) {
      return res.status(400).json({
        status: false,
        message: `Mobile number is not registerd`,
      });
    }
    // @ts-ignore
    const isMatch = await user.isValidPassword(password);

    if (!isMatch) {
      return res.status(400).json({
        status: false,
        message: "Username/password not valid",
      });
    }

    const access_token = await signAccessToken(user.id, userRole);
    const refresh_token = await signRefreshToken(user.id, userRole);

    return res.status(201).json({
      status: true,
      access_token,
      refresh_token,
    });
  });
};
