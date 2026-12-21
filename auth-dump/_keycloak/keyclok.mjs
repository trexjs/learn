import KcAdminClient from "@keycloak/keycloak-admin-client";

const kcAdminClient = new KcAdminClient();

// Authorize with username / password
await kcAdminClient.auth({
  username: process.env.KeycloakUsername,
  password: process.env.KeycloakPassword,
  grantType: "password",
  clientId: process.env.KeycloakClientId || "web-fe",
});
await kcAdminClient.auth({
  username: "recanteur",
  password: "admin@123",
  grantType: "password",
  clientId: "web-fe",
});
