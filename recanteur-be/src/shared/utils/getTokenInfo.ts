/* eslint-disable @typescript-eslint/no-explicit-any */
import { decode } from "jsonwebtoken";

export const getRealmName = async (token: any) => {
  try {
    if (!token || token === null) {
      console.log("token is missing");
      return false;
    }

    const authorizationToken = token.split(" ")[1];

    const decodedTokenData = decode(authorizationToken);
    const convertTokenToString = JSON.stringify(decodedTokenData);
    const tokenToJson = JSON.parse(convertTokenToString);

    const iss = tokenToJson.iss.split("/");

    const realmIndex = iss.indexOf("realms") + 1;

    const realm = iss[realmIndex];

    return realm;
  } catch (error: any) {
    console.error("Error in getting realm from token : ", error.message);
    return false;
  }
};

export const getTokenDetails = async (token: any) => {
  try {
    if (!token || token === null) {
      console.log("token is missing");
      return false;
    }

    const authorizationToken = token.split(" ")[1];

    const decodedTokenData = decode(authorizationToken);
    const convertTokenToString = JSON.stringify(decodedTokenData);
    const tokenToJson = JSON.parse(convertTokenToString);
    return tokenToJson;
  } catch (error: any) {
    console.error("Error in getting token details: ", error.message);
    return false;
  }
};

export const checkUserRolesInToken = async (token: any, userRole: string) => {
  try {
    if (!token || token === null) {
      console.log("token is missing");
      return false;
    }

    const authorizationToken = token.split(" ")[1];

    const decodedTokenData = decode(authorizationToken);
    const convertTokenToString = JSON.stringify(decodedTokenData);
    const tokenToJson = JSON.parse(convertTokenToString);
    const checkRole = tokenToJson.realm_access.roles.includes(userRole);
    if (checkRole) {
      return checkRole;
    } else {
      return false;
    }
  } catch (error: any) {
    console.error("Error in user role validation from token : ", error.message);
    return false;
  }
};
