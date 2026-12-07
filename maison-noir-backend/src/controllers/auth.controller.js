import { createAuthClient } from "../config/supabase.js";
import { env } from "../config/env.js";
import { setSessionCookies, clearSessionCookies } from "../utils/cookies.js";
import { ApiError } from "../utils/apiError.js";

export async function register(req, res) {
  const { fullName, email, password } = req.body;
  const auth = createAuthClient();
  const { data, error } = await auth.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } }
  });
  if (error) throw new ApiError(400, error.message);
  if (data.session) setSessionCookies(res, data.session);
  res.status(201).json({
    success: true,
    message: data.session ? "Account created successfully." : "Account created. Please verify your email.",
    data: { user: data.user, requiresEmailVerification: !data.session }
  });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const auth = createAuthClient();
  const { data, error } = await auth.auth.signInWithPassword({ email, password });
  if (error || !data.session) throw new ApiError(401, "Invalid email or password.");
  setSessionCookies(res, data.session);
  res.json({ success: true, message: "Logged in successfully.", data: { user: data.user } });
}

export async function refresh(req, res) {
  const refreshToken = req.cookies?.[env.REFRESH_COOKIE];
  if (!refreshToken) throw new ApiError(401, "Refresh session not found.");
  const auth = createAuthClient();
  const { data, error } = await auth.auth.refreshSession({ refresh_token: refreshToken });
  if (error || !data.session) {
    clearSessionCookies(res);
    throw new ApiError(401, "Session expired. Please log in again.");
  }
  setSessionCookies(res, data.session);
  res.json({ success: true, message: "Session refreshed." });
}

export async function logout(req, res) {
  const accessToken = req.cookies?.[env.ACCESS_COOKIE];
  const refreshToken = req.cookies?.[env.REFRESH_COOKIE];
  if (accessToken && refreshToken) {
    const auth = createAuthClient();
    await auth.auth.setSession({ access_token: accessToken, refresh_token: refreshToken });
    await auth.auth.signOut({ scope: "local" });
  }
  clearSessionCookies(res);
  res.json({ success: true, message: "Logged out successfully." });
}

export async function me(req, res) {
  res.json({
    success: true,
    data: {
      user: req.user,
      profile: req.profile
    }
  });
}

export async function forgotPassword(req, res) {
  const { email } = req.body;
  const auth = createAuthClient();
  const { error } = await auth.auth.resetPasswordForEmail(email, {
    redirectTo: env.PASSWORD_RESET_REDIRECT_URL || env.FRONTEND_URL
  });
  if (error) throw new ApiError(400, error.message);
  // Do not disclose whether an email exists.
  res.json({ success: true, message: "If an account exists, a recovery email has been sent." });
}


export async function createRecoverySession(req, res) {
  const { accessToken, refreshToken } = req.body;
  if (!accessToken || !refreshToken) throw new ApiError(400, "Recovery tokens are required.");
  const auth = createAuthClient();
  const { data, error } = await auth.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken
  });
  if (error || !data.session) throw new ApiError(401, "Recovery link is invalid or expired.");
  setSessionCookies(res, data.session);
  res.json({ success: true, message: "Recovery session established." });
}

export async function updatePassword(req, res) {
  const { password } = req.body;
  const accessToken = req.cookies?.[env.ACCESS_COOKIE];
  const refreshToken = req.cookies?.[env.REFRESH_COOKIE];
  if (!accessToken || !refreshToken) throw new ApiError(401, "Recovery session is missing.");
  const auth = createAuthClient();
  const { error: sessionError } = await auth.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken
  });
  if (sessionError) throw new ApiError(401, "Recovery session is invalid.");
  const { error } = await auth.auth.updateUser({ password });
  if (error) throw new ApiError(400, error.message);
  res.json({ success: true, message: "Password updated successfully." });
}
