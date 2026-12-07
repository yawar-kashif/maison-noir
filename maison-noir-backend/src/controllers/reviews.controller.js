import { supabaseAdmin } from "../config/supabase.js";
import { ApiError } from "../utils/apiError.js";

export async function listReviews(req, res) {
  const { data, error } = await supabaseAdmin.from("reviews").select("id,rating,title,body,created_at,profile:profiles(full_name,avatar_url)")
    .eq("product_id", req.params.productId).eq("is_published", true).order("created_at", { ascending: false });
  if (error) throw new ApiError(500, error.message);
  res.json({ success: true, data });
}
export async function createReview(req, res) {
  const { rating, title, body } = req.body;
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw new ApiError(400, "Rating must be from 1 to 5.");
  const { data, error } = await supabaseAdmin.from("reviews").insert({
    user_id: req.user.id, product_id: req.params.productId, rating, title, body
  }).select().single();
  if (error) throw new ApiError(400, error.message);
  res.status(201).json({ success: true, data });
}
export async function updateReview(req, res) {
  const payload = {};
  for (const key of ["rating", "title", "body"]) if (req.body[key] !== undefined) payload[key] = req.body[key];
  const { data, error } = await supabaseAdmin.from("reviews").update(payload)
    .eq("id", req.params.reviewId).eq("user_id", req.user.id).select().single();
  if (error || !data) throw new ApiError(404, error?.message || "Review not found.");
  res.json({ success: true, data });
}
export async function deleteReview(req, res) {
  const query = supabaseAdmin.from("reviews").delete().eq("id", req.params.reviewId);
  if (req.profile.role !== "admin") query.eq("user_id", req.user.id);
  const { error } = await query;
  if (error) throw new ApiError(400, error.message);
  res.json({ success: true, message: "Review deleted." });
}
