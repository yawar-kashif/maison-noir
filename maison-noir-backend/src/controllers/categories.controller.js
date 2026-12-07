import { supabaseAdmin } from "../config/supabase.js";
import { ApiError } from "../utils/apiError.js";

export async function listCategories(_req, res) {
  const { data, error } = await supabaseAdmin.from("categories").select("*").eq("is_active", true).order("name");
  if (error) throw new ApiError(500, error.message);
  res.json({ success: true, data });
}
export async function createCategory(req, res) {
  const { name, slug, description, imageUrl } = req.body;
  const { data, error } = await supabaseAdmin.from("categories").insert({
    name, slug, description, image_url: imageUrl
  }).select().single();
  if (error) throw new ApiError(400, error.message);
  res.status(201).json({ success: true, data });
}
export async function updateCategory(req, res) {
  const { name, slug, description, imageUrl, isActive } = req.body;
  const payload = {};
  if (name !== undefined) payload.name = name;
  if (slug !== undefined) payload.slug = slug;
  if (description !== undefined) payload.description = description;
  if (imageUrl !== undefined) payload.image_url = imageUrl;
  if (isActive !== undefined) payload.is_active = isActive;
  const { data, error } = await supabaseAdmin.from("categories").update(payload).eq("id", req.params.id).select().single();
  if (error || !data) throw new ApiError(404, error?.message || "Category not found.");
  res.json({ success: true, data });
}
export async function deleteCategory(req, res) {
  const { error } = await supabaseAdmin.from("categories").delete().eq("id", req.params.id);
  if (error) throw new ApiError(400, error.message);
  res.json({ success: true, message: "Category deleted." });
}
