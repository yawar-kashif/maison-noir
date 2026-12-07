import { supabaseAdmin } from "../config/supabase.js";
import { ApiError } from "../utils/apiError.js";

const fields = "id,name,slug,description,price,compare_at_price,category_id,images,stock,is_featured,is_active,created_at,updated_at";

export async function listProducts(req, res) {
  const { search, category, sort = "newest", page = "1", limit = "12", featured } = req.query;
  const pageNum = Math.max(1, Number(page) || 1);
  const pageSize = Math.min(48, Math.max(1, Number(limit) || 12));
  let query = supabaseAdmin.from("products").select(fields, { count: "exact" }).eq("is_active", true);
  if (search) query = query.ilike("name", `%${String(search).slice(0, 80)}%`);
  if (category) query = query.eq("category_id", category);
  if (featured === "true") query = query.eq("is_featured", true);
  if (sort === "price_asc") query = query.order("price", { ascending: true });
  else if (sort === "price_desc") query = query.order("price", { ascending: false });
  else if (sort === "name") query = query.order("name", { ascending: true });
  else query = query.order("created_at", { ascending: false });
  const from = (pageNum - 1) * pageSize;
  const { data, error, count } = await query.range(from, from + pageSize - 1);
  if (error) throw new ApiError(500, error.message);
  res.json({ success: true, data, pagination: { page: pageNum, limit: pageSize, total: count || 0, totalPages: Math.ceil((count || 0) / pageSize) } });
}

export async function getProduct(req, res) {
  const { data, error } = await supabaseAdmin.from("products").select(fields).eq("id", req.params.id).eq("is_active", true).single();
  if (error || !data) throw new ApiError(404, "Product not found.");
  res.json({ success: true, data });
}

export async function createProduct(req, res) {
  const payload = toDbProduct(req.body);
  const { data, error } = await supabaseAdmin.from("products").insert(payload).select(fields).single();
  if (error) throw new ApiError(400, error.message);
  res.status(201).json({ success: true, data });
}

export async function updateProduct(req, res) {
  const payload = toDbProduct(req.body);
  const { data, error } = await supabaseAdmin.from("products").update(payload).eq("id", req.params.id).select(fields).single();
  if (error || !data) throw new ApiError(404, error?.message || "Product not found.");
  res.json({ success: true, data });
}

export async function patchProduct(req, res) {
  const allowed = ["name", "description", "price", "compare_at_price", "category_id", "images", "stock", "is_featured", "is_active"];
  const payload = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
  if (!Object.keys(payload).length) throw new ApiError(400, "No valid fields supplied.");
  const { data, error } = await supabaseAdmin.from("products").update(payload).eq("id", req.params.id).select(fields).single();
  if (error || !data) throw new ApiError(404, error?.message || "Product not found.");
  res.json({ success: true, data });
}

export async function deleteProduct(req, res) {
  const { error } = await supabaseAdmin.from("products").delete().eq("id", req.params.id);
  if (error) throw new ApiError(400, error.message);
  res.json({ success: true, message: "Product deleted." });
}

function toDbProduct(body) {
  const map = { name: "name", slug: "slug", description: "description", price: "price", compareAtPrice: "compare_at_price", categoryId: "category_id", images: "images", stock: "stock", isFeatured: "is_featured", isActive: "is_active" };
  return Object.fromEntries(Object.entries(body).filter(([key]) => map[key]).map(([key, value]) => [map[key], value]));
}
