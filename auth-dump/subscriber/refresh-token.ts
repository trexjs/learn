import { Request, Response } from "express";

import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../../../shared/utils/jwt";

export const subscriberRefreshToken = async (req: Request, res: Response) => {
  try {
    // check for refresh token in the body
    const { refreshToken } = req.body;
    if (!refreshToken)
      return res.status(500).json({ status: false, message: "Bad request " });

    const subscriber: any = await verifyRefreshToken(refreshToken);

    // Generate the new Access and Refresh token return it back to the user
    const access_token = await signAccessToken(subscriber, "subscriber");
    const refresh_token = await signRefreshToken(subscriber, "subscriber");

    return res.status(201).json({
      status: true,
      data: {
        access_token,
        refresh_token,
      },
    });
  } catch (error) {
    return res
      .status(401)
      .json({ status: false, message: `Invalid refresh token` });
  }
};
