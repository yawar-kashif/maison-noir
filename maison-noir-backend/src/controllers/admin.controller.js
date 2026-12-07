import { supabaseAdmin } from "../config/supabase.js";
import { ApiError } from "../utils/apiError.js";

export async function dashboard(_req, res) {
  const [products, orders, profiles, sales] = await Promise.all([
    supabaseAdmin.from("products").select("id", { count: "exact", head: true }),
    supabaseAdmin.from("orders").select("id", { count: "exact", head: true }),
    supabaseAdmin.from("profiles").select("id", { count: "exact", head: true }),
    supabaseAdmin.from("orders").select("total").in("status", ["processing", "shipped", "delivered"])
  ]);
  for (const result of [products, orders, profiles, sales]) if (result.error) throw new ApiError(500, result.error.message);
  const totalSales = (sales.data || []).reduce((sum, order) => sum + Number(order.total || 0), 0);
  res.json({ success: true, data: {
    totalProducts: products.count || 0,
    totalOrders: orders.count || 0,
    totalCustomers: profiles.count || 0,
    totalSales
  }});
}
export async function listCustomers(req, res) {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
  const { data, error, count } = await supabaseAdmin.from("profiles").select("id,full_name,role,avatar_url,created_at", { count: "exact" })
    .eq("role", "customer").order("created_at", { ascending: false }).range((page - 1) * limit, page * limit - 1);
  if (error) throw new ApiError(500, error.message);
  res.json({ success: true, data, pagination: { page, limit, total: count || 0 } });
}
