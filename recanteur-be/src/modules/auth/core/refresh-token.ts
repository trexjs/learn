import { Request, Response } from "express";

import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../../../shared/utils/jwt";

export const userRefreshToken = (userRole: string) => {
  return async (req: Request, res: Response) => {
    try {
      // check for refresh token in the body
      const { refreshToken } = req.body;
      if (!refreshToken)
        return res.status(500).json({ status: false, message: "Bad request " });

      const tokenPayload: any = await verifyRefreshToken(refreshToken);

      if (tokenPayload?.userRole !== userRole)
        return res.status(500).json({
          status: false,
          message: `Invalid refresh token, Passed ${tokenPayload?.userRole} token for ${userRole}`,
        });

      // Generate the new Access and Refresh token return it back to the user
      const access_token = await signAccessToken(tokenPayload.aud, userRole);
      const refresh_token = await signRefreshToken(tokenPayload.aud, userRole);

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
};
