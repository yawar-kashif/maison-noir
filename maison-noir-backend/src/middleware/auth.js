import { createAuthClient, supabaseAdmin } from "../config/supabase.js";
import { env } from "../config/env.js";
import { ApiError } from "../utils/apiError.js";

export async function optionalAuth(req, _res, next) {
  try {
    const token = req.cookies?.[env.ACCESS_COOKIE] ||
      (req.headers.authorization?.startsWith("Bearer ")
        ? req.headers.authorization.slice(7)
        : null);
    if (!token) return next();
    const auth = createAuthClient();
    const { data, error } = await auth.auth.getUser(token);
    if (error || !data.user) return next();
    const { data: profile } = await supabaseAdmin
      .from("profiles").select("id, full_name, role, avatar_url")
      .eq("id", data.user.id).maybeSingle();
    req.user = data.user;
    req.profile = profile;
    next();
  } catch (error) { next(error); }
}

export async function requireAuth(req, _res, next) {
  try {
    const token = req.cookies?.[env.ACCESS_COOKIE] ||
      (req.headers.authorization?.startsWith("Bearer ")
        ? req.headers.authorization.slice(7)
        : null);
    if (!token) throw new ApiError(401, "Please log in to continue.");

    const auth = createAuthClient();
    const { data, error } = await auth.auth.getUser(token);
    if (error || !data.user) throw new ApiError(401, "Your session is invalid or expired.");

    const { data: profile, error: profileError } = await supabaseAdmin
      .from("profiles").select("id, full_name, role, avatar_url")
      .eq("id", data.user.id).single();

    if (profileError || !profile) throw new ApiError(403, "User profile is not available.");
    req.user = data.user;
    req.profile = profile;
    next();
  } catch (error) { next(error); }
}

export function requireAdmin(req, _res, next) {
  if (!req.profile || req.profile.role !== "admin") {
    return next(new ApiError(403, "Administrator access required."));
  }
  next();
}
