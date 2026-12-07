import { supabaseAdmin } from "../config/supabase.js";
import { ApiError } from "../utils/apiError.js";

export async function createOrder(req, res) {
  const { shippingAddress, paymentMethod = "cod", notes = null } = req.body;
  if (!shippingAddress || typeof shippingAddress !== "object") throw new ApiError(400, "Shipping address is required.");
  if (!["cod", "manual"].includes(paymentMethod)) throw new ApiError(400, "Unsupported payment method.");
  const { data: cart, error: cartError } = await supabaseAdmin.from("cart_items")
    .select("product_id,quantity,variant,product:products(id,name,price,stock,is_active)")
    .eq("user_id", req.user.id);
  if (cartError) throw new ApiError(500, cartError.message);
  if (!cart?.length) throw new ApiError(400, "Your cart is empty.");
  const items = cart.map((item) => ({
    product_id: item.product_id,
    quantity: item.quantity,
    variant: item.variant || {}
  }));
  // The database RPC performs stock checks, price lookup and inserts inside one transaction.
  const { data, error } = await supabaseAdmin.rpc("create_store_order", {
    p_user_id: req.user.id,
    p_items: items,
    p_shipping_address: shippingAddress,
    p_payment_method: paymentMethod,
    p_notes: notes
  });
  if (error) throw new ApiError(400, error.message);
  await supabaseAdmin.from("cart_items").delete().eq("user_id", req.user.id);
  res.status(201).json({ success: true, data });
}
export async function myOrders(req, res) {
  const { data, error } = await supabaseAdmin.from("orders")
    .select("*,order_items(*)").eq("user_id", req.user.id).order("created_at", { ascending: false });
  if (error) throw new ApiError(500, error.message);
  res.json({ success: true, data });
}
export async function getOrder(req, res) {
  const query = supabaseAdmin.from("orders").select("*,order_items(*)").eq("id", req.params.id);
  if (req.profile.role !== "admin") query.eq("user_id", req.user.id);
  const { data, error } = await query.single();
  if (error || !data) throw new ApiError(404, "Order not found.");
  res.json({ success: true, data });
}
export async function adminOrders(_req, res) {
  const { data, error } = await supabaseAdmin.from("orders").select("*,order_items(*)").order("created_at", { ascending: false });
  if (error) throw new ApiError(500, error.message);
  res.json({ success: true, data });
}
export async function updateOrderStatus(req, res) {
  const allowed = ["pending", "processing", "shipped", "delivered", "cancelled"];
  const { status } = req.body;
  if (!allowed.includes(status)) throw new ApiError(400, "Invalid order status.");
  const { data, error } = await supabaseAdmin.from("orders").update({ status }).eq("id", req.params.id).select().single();
  if (error || !data) throw new ApiError(404, error?.message || "Order not found.");
  res.json({ success: true, data });
}
export async function cancelMyOrder(req, res) {
  const { data: order, error: findError } = await supabaseAdmin.from("orders").select("id,status")
    .eq("id", req.params.id).eq("user_id", req.user.id).single();
  if (findError || !order) throw new ApiError(404, "Order not found.");
  if (!["pending", "processing"].includes(order.status)) throw new ApiError(409, "This order can no longer be cancelled.");
  const { data, error } = await supabaseAdmin.from("orders").update({ status: "cancelled" })
    .eq("id", order.id).select().single();
  if (error) throw new ApiError(400, error.message);
  res.json({ success: true, data });
}
