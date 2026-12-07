import { supabaseAdmin } from "../config/supabase.js";
import { ApiError } from "../utils/apiError.js";

export async function getProfile(req, res) {
  res.json({ success: true, data: req.profile });
}
export async function updateProfile(req, res) {
  const payload = {};
  for (const key of ["full_name", "avatar_url", "phone"]) {
    if (req.body[key] !== undefined) payload[key] = req.body[key];
  }
  if (!Object.keys(payload).length) throw new ApiError(400, "No valid profile fields supplied.");
  const { data, error } = await supabaseAdmin.from("profiles").update(payload).eq("id", req.user.id).select().single();
  if (error) throw new ApiError(400, error.message);
  res.json({ success: true, data });
}
