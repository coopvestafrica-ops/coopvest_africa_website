export const ENV = {
  appId: process.env.VITE_APP_ID ?? "",
  cookieSecret: process.env.JWT_SECRET ?? "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  oAuthServerUrl: process.env.OAUTH_SERVER_URL ?? "",
  ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
  isProduction: process.env.NODE_ENV === "production",
  forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
  forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? "",
};

// Validate required environment variables
//
// This project authenticates users through Firebase (client/src/context/AuthContext)
// and calls the Coopvest API over HTTP (VITE_API_URL). The OAuth values below belong
// to the older tRPC flow, which no live screen reaches, so a missing value must not
// take the site down: it is reported as a warning and the server keeps serving.
const validateEnvironment = () => {
  const warnings: string[] = [];

  // Needed only by the legacy tRPC OAuth flow
  if (!ENV.oAuthServerUrl) {
    warnings.push("OAUTH_SERVER_URL is not configured (legacy OAuth flow disabled)");
  }
  if (!ENV.appId) {
    warnings.push("VITE_APP_ID is not configured (legacy OAuth flow disabled)");
  }
  if (!ENV.cookieSecret) {
    warnings.push("JWT_SECRET is not configured (legacy OAuth flow disabled)");
  }

  // Optional variables with warnings
  if (!process.env.VITE_ANALYTICS_ENDPOINT) {
    warnings.push("VITE_ANALYTICS_ENDPOINT is not configured (analytics disabled)");
  }
  if (!process.env.VITE_ANALYTICS_WEBSITE_ID) {
    warnings.push("VITE_ANALYTICS_WEBSITE_ID is not configured (analytics disabled)");
  }

  warnings.forEach(warning => {
    console.warn(`[Config] ${warning}`);
  });
};

// Run validation on module load
validateEnvironment();