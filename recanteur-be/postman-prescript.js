// Function to handle token retrieval and refresh
function getToken(callback) {
  // Creating the request for token retrieval
  const tokenRequest = {
    method: "POST",
    url: `${pm.environment.get("authURL")}`,
    header: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: {
      mode: "raw",
      raw: JSON.stringify({
        mobile: pm.environment.get("mobile"),
        password: pm.environment.get("password"),
      }),
    },
  };

  // Sending the token retrieval request
  pm.sendRequest(tokenRequest, function (err, response) {
    if (err) {
      console.error("Error requesting token:", err);
      callback(err, null);
      return;
    }

    try {
      const responseData = JSON.parse(response.text());
      const accessToken = responseData.access_token;
      const refreshToken = responseData.refresh_token;
      pm.environment.set("jwt_token", accessToken);
      pm.environment.set("refresh_token", refreshToken);
      callback(null, accessToken);
    } catch (error) {
      console.error("Error parsing response:", error);
      callback(error, null);
    }
  });
}

// Function to refresh token
function refreshToken(refreshToken, callback) {
  const refreshTokenRequest = {
    method: "POST",
    url: `${pm.environment.get("refreshTokenURL")}`,
    header: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: {
      mode: "raw",
      raw: JSON.stringify({
        refresh_token: refreshToken,
      }),
    },
  };

  pm.sendRequest(refreshTokenRequest, function (err, response) {
    if (err) {
      console.error("Error refreshing token:", err);
      callback(err, null);
      return;
    }

    try {
      const responseData = JSON.parse(response.text());
      const accessToken = responseData.access_token;
      pm.environment.set("jwt_token", accessToken);
      callback(null, accessToken);
    } catch (error) {
      console.error("Error parsing response:", error);
      callback(error, null);
    }
  });
}

// Request token or refresh if expired
function requestTokenOrRefresh() {
  const refreshTokenValue = pm.environment.get("refresh_token");
  if (refreshTokenValue) {
    refreshToken(refreshTokenValue, function (err, accessToken) {
      if (err) {
        console.error("Error refreshing token:", err);
      } else {
        console.log("Token refreshed successfully:", accessToken);
      }
    });
  } else {
    getToken(function (err, accessToken) {
      if (err) {
        console.error("Error getting token:", err);
      } else {
        console.log("Token retrieved successfully:", accessToken);
      }
    });
  }
}

// Execute request token or refresh every 15 minutes
setInterval(requestTokenOrRefresh, 900000);
