/* eslint-disable @typescript-eslint/ban-ts-comment */

import { Request, Response } from "express";

import asyncHandler from "../../../shared/middlewares/async";
import Manager from "../../../models/Manager";
import { signAccessToken, signRefreshToken } from "../../../shared/utils/jwt";

// @desc      Login as a Manager
// @route     POST /login
// @plateform Mobile
// @access    Manager
export const managerLogin = asyncHandler(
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

    const manager = await Manager.findOne({
      mobile,
    });
    if (!manager) {
      return res.status(400).json({
        status: false,
        message: `Mobile number is not registerd`,
      });
    }
    // @ts-ignore
    const isMatch = await manager.isValidPassword(password);

    if (!isMatch) {
      return res.status(400).json({
        status: false,
        message: "Username/password not valid",
      });
    }

    const access_token = await signAccessToken(manager.id, "manager");
    const refresh_token = await signRefreshToken(manager.id);

    return res.status(201).json({
      status: true,
      access_token,
      refresh_token,
    });
  }
);
