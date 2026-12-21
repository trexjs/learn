/* eslint-disable @typescript-eslint/ban-ts-comment */

import { Request, Response } from "express";

import asyncHandler from "../../../shared/middlewares/async";
import Kotahkar from "../../../models/Kotahkar";
import { signAccessToken, signRefreshToken } from "../../../shared/utils/jwt";

// @desc      Login as a kotahkar
// @route     POST /login
// @plateform Mobile
// @access    Kotahkar
export const kotahkarLogin = asyncHandler(
  async (req: Request, res: Response) => {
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

    const kotahkar = await Kotahkar.findOne({
      mobile,
    });
    if (!kotahkar) {
      return res.status(400).json({
        status: false,
        message: `Mobile number is not registerd`,
      });
    }
    // @ts-ignore
    const isMatch = await kotahkar.isValidPassword(password);

    if (!isMatch) {
      return res.status(400).json({
        status: false,
        message: "Username/password not valid",
      });
    }

    const access_token = await signAccessToken(kotahkar.id, "kotahkar");
    const refresh_token = await signRefreshToken(kotahkar.id);

    return res.status(201).json({
      status: true,
      access_token,
      refresh_token,
    });
  }
);
