/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Request, Response } from "express";
import KcAdminClient from "@keycloak/keycloak-admin-client";
// const KcAdminClient = require("@keycloak/keycloak-admin-client").default;
import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
dayjs.extend(utc);
dayjs.extend(timezone);

import asyncHandler from "../../../shared/middlewares/async";
import { resSuccess } from "../../../shared/utils/response";
import Kotahkar from "../../../models/Kotahkar";
import { StatusCodes, ReasonPhrases, getReasonPhrase } from "http-status-codes";
import Manager from "../../../models/Manager";
import mongoose, { isValidObjectId } from "mongoose";

// @desc      Admin onboards a Kotahkar
// @route     POST /api/v1/onboard/kotahkar
// @access    Web
export const onboardKotahkar = asyncHandler(
  async (req: Request, res: Response) => {
    const {
      name,
      gender,
      mobile,
      email,
      password,
      confirm_password,
      organizationId,
      onborded_manager,
    } = req.body;
    // @ts-ignore
    // const { fieldname }: Express.MulterS3.File = req.file;
    const fieldname: any = req.file;
    // console.log(req.file);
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
    if (!fieldname) {
      errorList.push("Photo");
    }
    if (!password) {
      errorList.push("Password");
    }
    if (!confirm_password) {
      errorList.push("Confirm Password");
    }
    if (!organizationId) {
      errorList.push("organizationId");
    }
    if (!onborded_manager) {
      errorList.push("onborded_manager");
    }

    if (errorList.length > 0) {
      return res.status(400).json({
        status: false,
        message: `Missing ${errorList}`,
      });
    }

    if (req.body.organizationId) {
      const checkOrganizationIdExistence = await Kotahkar.findOne({
        organizationId: req.body.organizationId,
      });
      if (!checkOrganizationIdExistence) {
        return res.status(400).json({
          status: false,
          message: "Organization does not exist",
        });
      }
    }
    if (req.body.onborded_manager) {
      const checkManagerIdExistence = await Manager.findById({
        _id: req.body.onborded_manager,
      });
      //TODO: CHECK if onborded_manager is a valid ObjectId
      if (!mongoose.Types.ObjectId.isValid(req.body.onborded_manager)) {
        return res.status(400).json({
          status: false,
          message: "Id doesn't exist",
        });
      }
      if (!checkManagerIdExistence) {
        return res.status(400).json({
          status: false,
          message: "Manager does not exist",
        });
      }
    }
    const keycloakObj: any = [
      {
        baseUrl: process.env.KeycloakBaseUrl,
        realmName: process.env.KeycloakRealmName,
      },
      {
        username: process.env.KeycloakUsername,
        password: process.env.KeycloakPassword,
        grantType: process.env.KeycloakGrantType,
        clientId: process.env.KeycloakClientId,
        clientSecret: process.env.KeycloakClientSecret,
      },
    ];

    const emailVerified = false;

    const createdDate = dayjs().format("YYYY-MM-DD"); //dayjs().tz('Asia/Kolkata').format('YYYY-MM-DD');
    const newKotahkar = new Kotahkar({
      organizationId: req.body.organizationId,
      name: name,
      gender: gender,
      email,
      photo:
        typeof req.file !== "undefined"
          ? (req.file as Express.MulterS3.File).location
          : "",
      mobile,
      createdDate,
      password,
      confirm_password,
      onborded_manager,
    });

    await newKotahkar.save();
    return resSuccess(
      res,
      StatusCodes.CREATED,
      ReasonPhrases.CREATED,
      newKotahkar
    );
    // return res.status(200).json({
    //   status: true,
    //   data: newKotahkar,
    //   message: "Kotahkar onboarded successfully",
    // });
  }
);
