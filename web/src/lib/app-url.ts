/**
 * The hosted app's origin. Sign-in, sign-up, MCP and agent-setup links all
 * point here, so a deployment that runs the app on its own domain changes
 * only this file.
 */
export const APP_ORIGIN = "https://seo.alanpally.com";

/** Where someone makes an account. */
export const APP_SIGN_UP_URL = `${APP_ORIGIN}/sign-up`;

/** Where someone signs in. */
export const APP_SIGN_IN_URL = `${APP_ORIGIN}/sign-in`;
