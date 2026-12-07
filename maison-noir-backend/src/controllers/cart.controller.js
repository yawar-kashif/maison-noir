import { supabaseAdmin } from "../config/supabase.js";
import { ApiError } from "../utils/apiError.js";

export async function getCart(req, res) {
  const { data, error } = await supabaseAdmin.from("cart_items")
    .select("id,quantity,variant,product:products(id,name,slug,price,images,stock,is_active)")
    .eq("user_id", req.user.id).order("created_at", { ascending: false });
  if (error) throw new ApiError(500, error.message);
  res.json({ success: true, data });
}
export async function addCartItem(req, res) {
  const { productId, quantity = 1, variant = {} } = req.body;
  if (!productId || !Number.isInteger(quantity) || quantity < 1) throw new ApiError(400, "Valid productId and quantity are required.");
  const { data: product, error: productError } = await supabaseAdmin.from("products").select("id,stock,is_active").eq("id", productId).single();
  if (productError || !product || !product.is_active) throw new ApiError(404, "Product unavailable.");
  if (quantity > product.stock) throw new ApiError(409, "Requested quantity exceeds available stock.");
  const { data: existing } = await supabaseAdmin.from("cart_items").select("id,quantity").eq("user_id", req.user.id).eq("product_id", productId).maybeSingle();
  const nextQty = (existing?.quantity || 0) + quantity;
  if (nextQty > product.stock) throw new ApiError(409, "Requested quantity exceeds available stock.");
  const result = existing
    ? await supabaseAdmin.from("cart_items").update({ quantity: nextQty, variant }).eq("id", existing.id).select().single()
    : await supabaseAdmin.from("cart_items").insert({ user_id: req.user.id, product_id: productId, quantity, variant }).select().single();
  if (result.error) throw new ApiError(400, result.error.message);
  res.status(201).json({ success: true, data: result.data });
}
export async function updateCartItem(req, res) {
  const quantity = Number(req.body.quantity);
  if (!Number.isInteger(quantity) || quantity < 1) throw new ApiError(400, "Quantity must be a positive integer.");
  const { data: item, error: itemError } = await supabaseAdmin.from("cart_items").select("id,product_id").eq("id", req.params.itemId).eq("user_id", req.user.id).single();
  if (itemError || !item) throw new ApiError(404, "Cart item not found.");
  const { data: product } = await supabaseAdmin.from("products").select("stock,is_active").eq("id", item.product_id).single();
  if (!product?.is_active || quantity > product.stock) throw new ApiError(409, "Requested quantity is unavailable.");
  const { data, error } = await supabaseAdmin.from("cart_items").update({ quantity }).eq("id", item.id).select().single();
  if (error) throw new ApiError(400, error.message);
  res.json({ success: true, data });
}
export async function removeCartItem(req, res) {
  const { error } = await supabaseAdmin.from("cart_items").delete().eq("id", req.params.itemId).eq("user_id", req.user.id);
  if (error) throw new ApiError(400, error.message);
  res.json({ success: true, message: "Cart item removed." });
}
