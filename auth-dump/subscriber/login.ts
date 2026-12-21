/* eslint-disable @typescript-eslint/ban-ts-comment */

import { Request, Response } from "express";

import asyncHandler from "../../../shared/middlewares/async";
import Subscriber from "../../../models/Subscriber";
import { signAccessToken, signRefreshToken } from "../../../shared/utils/jwt";

// @desc      Login as a Subscriber
// @route     POST /login
// @plateform Mobile
// @access    Subscriber
export const subscriberLogin = asyncHandler(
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

    const subscriber = await Subscriber.findOne({
      mobile,
    });
    if (!subscriber) {
      return res.status(400).json({
        status: false,
        message: `Mobile number is not registerd`,
      });
    }
    // @ts-ignore
    const isMatch = await subscriber.isValidPassword(password);

    if (!isMatch) {
      return res.status(400).json({
        status: false,
        message: "Username/password not valid",
      });
    }

    const access_token = await signAccessToken(subscriber.id, "subscriber");
    const refresh_token = await signRefreshToken(subscriber.id, "subscriber");

    return res.status(201).json({
      status: true,
      access_token,
      refresh_token,
    });
  }
);
