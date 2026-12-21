const express = require("express");
const organizationAdminRouter = express.Router();
const axios = require("axios");
const KcAdminClient = require("@keycloak/keycloak-admin-client").default;
const amqp = require("amqplib");
const dayjs = require("dayjs");
const timezone = require("dayjs/plugin/timezone");
const utc = require("dayjs/plugin/utc");
dayjs.extend(utc);
dayjs.extend(timezone);

const passwordValidator = require("password-validator");
const dotenv = require("dotenv");
const path = require("path");

const imageUpload = require("../middleware/image-upload");
const OrganizationAdminSchema = require("../model/Organization-Admin");
const OrganizationSchema = require("../model/Organization");
const createConnection = require("../middleware/connection");
const createOrganizationConnection = require("../middleware/organizationConnection");
const validatePhoneNumber = require("../middleware/validations");

const schema = new passwordValidator();
schema
  .is()
  .min(8)
  .is()
  .max(20)
  .has()
  .uppercase()
  .has()
  .lowercase()
  .has()
  .not()
  .spaces();

dotenv.config({
  path: path.resolve(`./environments/.env.${process.env.NODE_ENV}`),
});

organizationAdminRouter.post(
  "/organization-admin/store",
  // createConnection,
  imageUpload("organization-admin/profile/").fields([
    { name: "photo", maxCount: 1 },
    { name: "logo", maxCount: 1 },
    { name: "idProof", maxCount: 1 },
  ]),
  async (req, res) => {
    const globalConnectionModel = await createOrganizationConnection("global");
    if (!globalConnectionModel) {
      return res.status(400).json({
        status: false,
        message: "Failed db connection",
      });
    }
    const connectionModel = await createOrganizationConnection(
      req.body.organizationId
    );
    if (!connectionModel) {
      return res.status(400).json({
        status: false,
        message: "Failed db connection",
      });
    }

    const Organization = Object(globalConnectionModel.dynamicdb.organization);
    const OrganizationAdmin = Object(
      connectionModel.dynamicdb.organizationAdmin
    );
    const OrganizationKeyCloakResources = Object(
      globalConnectionModel.dynamicdb.organizationkeycloakresources
    );

    try {
      let {
        firstName,
        middleName,
        lastName,
        gender,
        telecom,
        age,
        email,
        birthDate,
        userName,
        password,
      } = req.body;
      const errorList = [];

      if (!req.body.organizationId) {
        errorList.push("organization id");
      }

      // organization admin details
      if (!firstName) {
        errorList.push("first name");
      }
      if (!lastName) {
        errorList.push("last name");
      }
      if (!gender) {
        errorList.push("gender");
      }
      if (!birthDate && !age) {
        errorList.push("birth date or age");
      }
      if (!email) {
        errorList.push("email");
      }
      // if (!req.body.userName) {
      //     errorList.push('username');
      // }
      // if(!req.body.streetName){errorList.push('organization street name')}
      if (!req.body.district) {
        errorList.push("district");
      }
      if (!req.body.postalCode) {
        errorList.push("postal code");
      }
      if (!req.body.email) {
        errorList.push("email");
      }
      if (!req.body.telecom) {
        errorList.push("telecom");
      }
      if (!req.body.country) {
        errorList.push("country");
      }

      if (errorList.length > 0) {
        return res.status(400).json({
          status: false,
          message: `Missing ${errorList}`,
        });
      }

      if (telecom) {
        const telecomValidation = await validatePhoneNumber(
          req.body.country,
          telecom
        );
        if (!telecomValidation) {
          return res.status(400).json({
            status: false,
            message: "Telecom number is not valid",
          });
        }
      }

      if (birthDate && (!age || age == null)) {
        const years = dayjs().diff(birthDate, "year");
        age = years;
      }

      let name = "";
      if (req.body.middleName !== undefined) {
        name =
          (firstName !== undefined ? firstName : "") +
          " " +
          (middleName !== "" ? middleName + " " : "") +
          (lastName !== undefined ? lastName : "");
      } else {
        name =
          (firstName !== undefined ? firstName : null) +
          " " +
          (lastName !== undefined ? lastName : null);
      }

      // const checkUsernameExistence = await OrganizationAdmin.findOne({
      //     userName: req.body.email
      // });
      // if (checkUsernameExistence) {
      //     return res.status(400).json({
      //         status: false,
      //         message: 'Email already exists'
      //     });
      // }

      // const checkTelecomExistence = await OrganizationAdmin.findOne({
      //     telecom: req.body.telecom
      // });
      // if (checkTelecomExistence) {
      //     return res.status(400).json({
      //         status: false,
      //         message: 'Telecom already exists'
      //     });
      // }

      let emailVerified = false;
      if (req.body.email) {
        // const checkEmailExistence = await OrganizationAdmin.findOne({
        //     email: req.body.email
        // });
        // if (checkEmailExistence) {
        //     return res.status(400).json({
        //         status: false,
        //         message: 'Email already exists'
        //     });
        // }
        // emailVerified = true;
      }

      // if (req.body.organizationEmail) {
      //     const checkEmailExistence = await Organization.findOne({
      //         organizationEmail: req.body.organizationEmail
      //     });
      //     if (checkEmailExistence) {
      //         return res.status(400).json({
      //             status: false,
      //             message: 'Organization email already exists'
      //         });
      //     }
      // }

      // if (req.body.organizationTelecom) {
      //     const checkTelecomExistence = await Organization.findOne({
      //         organizationTelecom: req.body.organizationTelecom
      //     });
      //     if (checkTelecomExistence) {
      //         return res.status(400).json({
      //             status: false,
      //             message: 'Organization telecom already exists'
      //         });
      //     }
      // }

      if (req.body.organizationId) {
        const checkOrganizationIdExistence = await Organization.findOne({
          organizationId: req.body.organizationId,
        });
        if (!checkOrganizationIdExistence) {
          return res.status(400).json({
            status: false,
            message: "Organization does not exist",
          });
        }
      }

      const createdDate = dayjs().format("YYYY-MM-DD"); //dayjs().tz('Asia/Kolkata').format('YYYY-MM-DD');
      const keycloakObj = [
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

      if (req.body.email) {
        let emailExists = false;
        const kcAdminClient = new KcAdminClient(keycloakObj[0]);
        await kcAdminClient.auth(keycloakObj[1]);
        await kcAdminClient.users
          .findOne({
            realm: req.body.organizationId,
            email: req.body.email,
          })
          .then((data) => {
            if (Object.keys(data).length > 0) {
              emailExists = true;
            } else {
              emailVerified = true;
            }
          })
          .catch((error) => {
            console.log("error", error);
            res.status(400).json({
              status: false,
              message: error.message,
            });
          });
        if (emailExists) {
          return res.status(400).json({
            status: false,
            message: "Email already exists",
          });
        }
      }

      if (req.body.userName) {
        let usernameExists = false;
        const kcAdminClient = new KcAdminClient(keycloakObj[0]);
        await kcAdminClient.auth(keycloakObj[1]);
        await kcAdminClient.users
          .findOne({
            realm: req.body.organizationId,
            username: req.body.userName,
          })
          .then((data) => {
            if (Object.keys(data).length > 0) {
              usernameExists = true;
            }
          })
          .catch((error) => {
            console.log("error", error);
            res.status(400).json({
              status: false,
              message: error.message,
            });
          });
        if (usernameExists) {
          return res.status(400).json({
            status: false,
            message: "Username already exists",
          });
        }
      }

      let newOrganizationAdmin = new OrganizationAdmin({
        organizationId: req.body.organizationId,
        name,
        userName,
        createdDate,
        addresses: {
          addressLines: {
            addressSiteName: req.body.addressSiteName,
            floorNumber: req.body.floorNumber ? req.body.floorNumber : "",
            streetName: req.body.streetName ? req.body.streetName : "",
            streetNumber: req.body.streetNumber ? req.body.streetNumber : "",
          },
          district: req.body.district,
          postalCode: req.body.postalCode,
          town: req.body.town,
          state: req.body.state,
          country: req.body.country,
        },
        sex: gender,
        telecom,
        birthDate,
        age,
        email,
        maritalStatus: req.body.maritalStatus,
        photo:
          typeof req.files.photo !== "undefined"
            ? req.files.photo[0].location
            : "",
        idProofName: req.body.idProofName,
        id: req.body.proofId,
        proofLocation:
          typeof req.files.idProof !== "undefined"
            ? req.files.idProof[0].location
            : "",
        onboardingStatus: "Verified",
      });

      await newOrganizationAdmin
        .save()
        .then(async (adminData) => {
          const kcAdminClient = new KcAdminClient(keycloakObj[0]);
          await kcAdminClient.auth(keycloakObj[1]);

          const orgAdminDataToKeycloak = {
            realm: req.body.organizationId,
            username: userName,
            email: email,
            firstName: firstName,
            lastName: lastName,
            credentials: [
              {
                type: "password",
                value: password,
                temporary: false,
              },
            ],
            attributes: {
              patientOnboarding: ["Create"],
              chwOnboarding: ["Create"],
              facilityManagerOnboarding: ["Create"],
              doctorOnboarding: ["Create"],
              chwProfile: ["Read", "Update"],
              chwAttendence: ["Read"],
              cmsProperties: ["Create", "Read", "Update", "Delete"],
              consentData: ["Read", "Delete"],
              doctorProfile: ["Read", "Update"],
              doctorServices: ["Read", "Update"],
              facilityOnboarding: ["Create", "Read", "Update", "Delete"],
              facilityProfile: ["Read,Update"],
              facilityChwAssign: ["Read", "Update"],
              facilityManagerProfile: ["Read", "Update"],
              healthCardDetails: ["Create", "Read", "Update", "Delete"],
              healthCardLimit: ["Create", "Read", "Update", "Delete"],
              patientProfile: ["Read", "Update"],
              patientServices: ["Create", "Read", "Update", "Delete"],
              prescription: ["Read", "Update"],
              projectDetails: ["Create", "Read", "Update", "Delete"],
              reportManagement: ["Create", "Read", "Delete"],
              taskDetails: ["Create", "Read", "Update", "Delete"],
              consultationDetails: ["Create", "Read", "Update"],
              vitalsList: ["Read"],
              vitalsCollection: ["Create", "Read"],
              vitalRange: ["Create", "Read", "Update", "Delete"],
              focusedGroupData: ["Create", "Read", "Update"],
              focusedGroupList: ["Create", "Read", "Update", "Delete"],
              patientFocusedGroup: ["Create", "Read", "Update"],
              formDetails: ["Create", "Read", "Update", "Delete"],
              feedbackDetails: ["Create", "Read", "Delete"],
              organizationAdminProfile: ["Read", "Update"],
              organizationProfile: ["Read", "Update"],
            },
            emailVerified: emailVerified,
            enabled: true,
          };
          if (req.body.telecom) {
            orgAdminDataToKeycloak.attributes.phone = req.body.telecom;
          }

          await kcAdminClient.users
            .create(orgAdminDataToKeycloak)
            .then(async (createdUser) => {
              const keycloakId = createdUser.id;
              const updateKeycloakId = await OrganizationAdmin.findOneAndUpdate(
                { userName: userName },
                { keycloakId },
                { new: true }
              );
              if (updateKeycloakId) {
                const organizationKeyCloakResourcesRoles =
                  await OrganizationKeyCloakResources.findOne(
                    {
                      organizationId: req.body.organizationId,
                    },
                    {
                      roles: {
                        $elemMatch: {
                          roleName: "ORGANIZATION_ADMIN",
                        },
                      },
                    }
                  );

                if (
                  organizationKeyCloakResourcesRoles &&
                  organizationKeyCloakResourcesRoles.roles.length > 0
                ) {
                  await kcAdminClient.users.addRealmRoleMappings({
                    id: keycloakId,
                    roles: [
                      {
                        id: organizationKeyCloakResourcesRoles.roles[0].roleId,
                        name: organizationKeyCloakResourcesRoles.roles[0]
                          .roleName,
                      },
                    ],
                    realm: req.body.organizationId,
                  });

                  const organizationAdminData = {
                    name: updateKeycloakId.name,
                    firstName,
                    middleName,
                    lastName,
                    email: updateKeycloakId.email,
                    age: updateKeycloakId.age,
                    gender: updateKeycloakId.sex,
                    telecom: updateKeycloakId.telecom,
                    birthDate: updateKeycloakId.birthDate,
                    keycloakId: keycloakId,
                    userName: updateKeycloakId.userName,
                    address: updateKeycloakId.addresses,
                    maritalStatus: updateKeycloakId.maritalStatus,
                    photo: updateKeycloakId.photo,
                    idProofName: updateKeycloakId.idProofName,
                    id: updateKeycloakId.id,
                    proofLocation: updateKeycloakId.proofLocation,
                    onboardingStatus: updateKeycloakId.onboardingStatus,
                    organizationId: updateKeycloakId.organizationId,
                    realmName: updateKeycloakId.organizationId,
                  };

                  const newUserToRbac = {
                    name: name,
                    userName: updateKeycloakId.userName,
                    organizationId: req.headers.realmName,
                    keycloakId: updateKeycloakId.keycloakId,
                    attributes: [
                      {
                        attributeName: "patientOnboarding",
                        attributeValue: ["Create"],
                      },
                      {
                        attributeName: "chwOnboarding",
                        attributeValue: ["Create"],
                      },
                      {
                        attributeName: "facilityManagerOnboarding",
                        attributeValue: ["Create"],
                      },
                      {
                        attributeName: "doctorOnboarding",
                        attributeValue: ["Create"],
                      },
                      {
                        attributeName: "chwProfile",
                        attributeValue: ["Read", "Update"],
                      },
                      {
                        attributeName: "chwAttendence",
                        attributeValue: ["Read"],
                      },
                      {
                        attributeName: "cmsProperties",
                        attributeValue: ["Create", "Read", "Update", "Delete"],
                      },
                      {
                        attributeName: "consentData",
                        attributeValue: ["Read", "Delete"],
                      },
                      {
                        attributeName: "doctorProfile",
                        attributeValue: ["Read", "Update"],
                      },
                      {
                        attributeName: "doctorServices",
                        attributeValue: ["Read", "Update"],
                      },
                      {
                        attributeName: "facilityOnboarding",
                        attributeValue: ["Create", "Read", "Update", "Delete"],
                      },
                      {
                        attributeName: "facilityProfile",
                        attributeValue: ["Read,Update"],
                      },
                      {
                        attributeName: "facilityChwAssign",
                        attributeValue: ["Read", "Update"],
                      },
                      {
                        attributeName: "facilityManagerProfile",
                        attributeValue: ["Read", "Update"],
                      },
                      {
                        attributeName: "healthCardDetails",
                        attributeValue: ["Create", "Read", "Update", "Delete"],
                      },
                      {
                        attributeName: "healthCardLimit",
                        attributeValue: ["Create", "Read", "Update", "Delete"],
                      },
                      {
                        attributeName: "patientProfile",
                        attributeValue: ["Read", "Update"],
                      },
                      {
                        attributeName: "patientServices",
                        attributeValue: ["Create", "Read", "Update", "Delete"],
                      },
                      {
                        attributeName: "prescription",
                        attributeValue: ["Read", "Update"],
                      },
                      {
                        attributeName: "projectDetails",
                        attributeValue: ["Create", "Read", "Update", "Delete"],
                      },
                      {
                        attributeName: "reportManagement",
                        attributeValue: ["Create", "Read", "Delete"],
                      },
                      {
                        attributeName: "taskDetails",
                        attributeValue: ["Create", "Read", "Update", "Delete"],
                      },
                      {
                        attributeName: "consultationDetails",
                        attributeValue: ["Create", "Read", "Update"],
                      },
                      {
                        attributeName: "vitalsList",
                        attributeValue: ["Read"],
                      },
                      {
                        attributeName: "vitalsCollection",
                        attributeValue: ["Create", "Read"],
                      },
                      {
                        attributeName: "vitalRange",
                        attributeValue: ["Create", "Read", "Update", "Delete"],
                      },
                      {
                        attributeName: "focusedGroupData",
                        attributeValue: ["Create", "Read", "Update"],
                      },
                      {
                        attributeName: "focusedGroupList",
                        attributeValue: ["Create", "Read", "Update", "Delete"],
                      },
                      {
                        attributeName: "patientFocusedGroup",
                        attributeValue: ["Create", "Read", "Update"],
                      },
                      {
                        attributeName: "formDetails",
                        attributeValue: ["Create", "Read", "Update", "Delete"],
                      },
                      {
                        attributeName: "feedbackDetails",
                        attributeValue: ["Create", "Read", "Delete"],
                      },
                      {
                        attributeName: "organizationAdminProfile",
                        attributeValue: ["Read", "Update"],
                      },
                      {
                        attributeName: "organizationProfile",
                        attributeValue: ["Read", "Update"],
                      },
                    ],
                    userType: "ORGANIZATION ADMIN",
                    realmName: req.body.organizationId,
                  };

                  const produce = async () => {
                    const amqpServer = process.env.RABBIT_URL;
                    const connection = await amqp.connect(amqpServer);
                    const channel = await connection.createChannel();

                    await channel.sendToQueue(
                      "new_organization-admin_registration_acc",
                      Buffer.from(JSON.stringify(organizationAdminData))
                    );
                    console.log(
                      `Organization admin details sent successfully`,
                      organizationAdminData
                    );

                    await channel.sendToQueue(
                      "new_user_rbac",
                      Buffer.from(JSON.stringify(newUserToRbac))
                    );
                    console.log(
                      `Organization Admin details sent to rbac successfully`
                    );

                    await channel.close();
                    await connection.close();
                  };
                  produce().catch(console.error.message);
                  return res.status(201).json({
                    status: true,
                    message: "Organization admin is added successfully",
                    data: {
                      organizationAdmin: adminData,
                    },
                  });
                } else {
                  console.log("Failed to get role details");
                  const removeUserFromKeycloak = await kcAdminClient.users.del({
                    id: keycloakId,
                    realm: req.headers.realmName,
                  });
                  const removeUser = await OrganizationAdmin.findOneAndDelete({
                    userName: userName,
                  });
                  res.status(400).json({
                    status: false,
                    message: "Failed to get role details",
                  });
                }
              } else {
                return res.status(400).json({
                  status: false,
                  message:
                    "Failed to update the Keycloak Id of organization admin",
                });
              }
            })
            .catch((error) => {
              console.log(error.message);
              removeUser(userName, req.body.organizationId);
              return res.status(400).json({
                status: false,
                message: error.message,
              });
            });
        })
        .catch((error) => {
          console.log(error.message);
          if (
            !error.message.includes("E11000 duplicate key error collection")
          ) {
            removeUser(userName, req.headers.realmName);
          }
          return res.status(400).json({
            status: false,
            message: error.message,
          });
        });
      // })
      // .catch((error) => {
      //     res.status(400).json({
      //         status: false,
      //         message: error.message
      //     });
      // });
    } catch (error) {
      return res.status(400).json({
        status: false,
        message: error.message,
      });
    }
  }
);

async function removeUser(userName, realmName) {
  try {
    if (!realmName || realmName === null) {
      console.log(`Missing realm name`);
      return false;
    }
    const dbConnection = await createOrganizationConnection(realmName);
    const OrganizationAdmin = Object(dbConnection.dynamicdb.organizationAdmin);
    const removeUser = await OrganizationAdmin.findOneAndDelete({
      userName: userName,
    });
  } catch (error) {
    console.log(error.message);
  }
}

module.exports = organizationAdminRouter;
