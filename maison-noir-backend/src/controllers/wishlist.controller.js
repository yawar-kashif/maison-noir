import { supabaseAdmin } from "../config/supabase.js";
import { ApiError } from "../utils/apiError.js";

export async function getWishlist(req, res) {
  const { data, error } = await supabaseAdmin.from("wishlist_items")
    .select("id,created_at,product:products(id,name,slug,price,images,is_active)")
    .eq("user_id", req.user.id).order("created_at", { ascending: false });
  if (error) throw new ApiError(500, error.message);
  res.json({ success: true, data });
}
export async function addWishlist(req, res) {
  const { productId } = req.body;
  const { data, error } = await supabaseAdmin.from("wishlist_items")
    .upsert({ user_id: req.user.id, product_id: productId }, { onConflict: "user_id,product_id" })
    .select().single();
  if (error) throw new ApiError(400, error.message);
  res.status(201).json({ success: true, data });
}
export async function removeWishlist(req, res) {
  const { error } = await supabaseAdmin.from("wishlist_items").delete()
    .eq("user_id", req.user.id).eq("product_id", req.params.productId);
  if (error) throw new ApiError(400, error.message);
  res.json({ success: true, message: "Wishlist item removed." });
}
