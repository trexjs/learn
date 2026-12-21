/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-var-requires */
// const KcAdminClient = require("keycloak-admin").default;
const KcAdminClient = require("@keycloak/keycloak-admin-client").default;

let kcAdminClientInstance: any;

const initializeKeycloakClient = async () => {
  if (!kcAdminClientInstance) {
    kcAdminClientInstance = new KcAdminClient({
      baseUrl: process.env.KeycloakBaseUrl,
      realmName: process.env.KeycloakRealmName,
    });

    await kcAdminClientInstance.auth({
      username: process.env.KeycloakUsername,
      password: process.env.KeycloakPassword,
      grantType: process.env.KeycloakGrantType,
      clientId: process.env.KeycloakClientId,
      clientSecret: process.env.KeycloakClientSecret,
    });
  }

  return kcAdminClientInstance;
};

module.exports = {
  initializeKeycloakClient,
};
