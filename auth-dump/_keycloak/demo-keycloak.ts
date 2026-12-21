// /* eslint-disable @typescript-eslint/no-var-requires */
// /* eslint-disable @typescript-eslint/no-unused-vars */
// /* eslint-disable @typescript-eslint/no-explicit-any */
// import { Request, Response } from "express";
// const { initializeKeycloakClient } = require("../../../shared/utils/keycloak");
// import dayjs from "dayjs";
// import timezone from "dayjs/plugin/timezone";
// import utc from "dayjs/plugin/utc";
// dayjs.extend(utc);
// dayjs.extend(timezone);

// import asyncHandler from "../../../shared/middlewares/async";
// import { resError } from "../../../shared/utils/response";
// import Manager from "../../../models/Manager";

// // @desc      Admin onboards a Manager
// // @route     POST /api/v1/manager
// // @access    Web
// export const onboardOrganization = asyncHandler(
//   async (req: Request, res: Response) => {
//     const kcAdminClient = await initializeKeycloakClient();
//     const {
//       name,
//       gender,
//       mobile,
//       email,
//       password,
//       confirm_password,
//       organizationId,
//     } = req.body;
//     const errorList = [];

//     if (!name) {
//       errorList.push("name");
//     }
//     if (!gender) {
//       errorList.push("gender");
//     }
//     if (!email) {
//       errorList.push("email");
//     }
//     if (!mobile) {
//       errorList.push("Phone Number");
//     }
//     if (!password) {
//       errorList.push("Password");
//     }
//     if (!confirm_password) {
//       errorList.push("Confirm Password");
//     }
//     if (!organizationId) {
//       errorList.push("organizationId");
//     }

//     if (errorList.length > 0) {
//       return res.status(400).json({
//         status: false,
//         message: `Missing ${errorList}`,
//       });
//     }

//     if (req.body.organizationId) {
//       const checkOrganizationIdExistence = await Manager.findOne({
//         organizationId: req.body.organizationId,
//       });
//       if (!checkOrganizationIdExistence) {
//         return res.status(400).json({
//           status: false,
//           message: "Organization does not exist",
//         });
//       }
//     }

//     const emailVerified = false;
//     // if (req.body.email) {
//     //   let emailExists = false;
//     //   const kcAdminClient = new KcAdminClient(keycloakObj[0]);
//     //   await kcAdminClient.auth(keycloakObj[1]);
//     //   await kcAdminClient.users
//     //     .findOne({
//     //       realm: req.body.organizationId,
//     //       email: req.body.email,
//     //     })
//     //     .then((data: any) => {
//     //       if (Object.keys(data).length > 0) {
//     //         emailExists = true;
//     //       } else {
//     //         emailVerified = true;
//     //       }
//     //     })
//     //     .catch((error: any) => {
//     //       console.log("error", error);
//     //       res.status(400).json({
//     //         status: false,
//     //         message: error.message,
//     //       });
//     //     });
//     //   if (emailExists) {
//     //     return res.status(400).json({
//     //       status: false,
//     //       message: "Email already exists",
//     //     });
//     //   }
//     // }

//     const createdDate = dayjs().format("YYYY-MM-DD"); //dayjs().tz('Asia/Kolkata').format('YYYY-MM-DD');
//     const newManager = new Manager({
//       organizationId: req.body.organizationId,
//       name: name,
//       gender: gender,
//       email,
//       mobile,
//       createdDate,
//       password,
//       confirm_password,
//     });
//     const users = await kcAdminClient.users.find();
//     console.log("users", kcAdminClient.users.find());
//     // await newManager
//     //   .save()
//     //   .then(async (managerData: any) => {
//     //     const orgManagerDataToKeycloak = {
//     //       realm: organizationId,
//     //       email: email,
//     //       name: name,
//     //       gender: gender,
//     //       credentials: [
//     //         {
//     //           type: "password",
//     //           value: password,
//     //           temporary: false,
//     //         },
//     //       ],
//     //       attributes: {},
//     //       emailVerified: emailVerified,
//     //       enabled: true,
//     //     };
//     //     await kcAdminClient.users
//     //       .create(orgManagerDataToKeycloak)
//     //       .then(async (createdUser: any) => {
//     //         const keycloakId = createdUser.id;
//     //         const updateKeycloakId = await Manager.findOneAndUpdate(
//     //           { name: name },
//     //           { keycloakId },
//     //           { new: true }
//     //         );
//     //         res.status(201).json({
//     //           status: true,
//     //           data: managerData,
//     //         });
//     //       })
//     //       .catch((error: any) => {
//     //         console.log(error.message);
//     //         // return res.status(400).json({
//     //         //   status: false,
//     //         //   message: error.message,
//     //         // });
//     //       });
//     //   })
//     //   .catch((error: any) => {
//     //     res.status(400).json({
//     //       status: false,
//     //       message: error.message,
//     //     });
//     //   });
//   }
// );
export {};
