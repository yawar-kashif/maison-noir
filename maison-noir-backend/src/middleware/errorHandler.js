import { env } from "../config/env.js";

export function notFound(req, _res, next) {
  next(Object.assign(new Error(`Route not found: ${req.method} ${req.originalUrl}`), { statusCode: 404 }));
}

export function errorHandler(err, _req, res, _next) {
  const status = err.statusCode || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    success: false,
    message: status >= 500 && env.NODE_ENV === "production"
      ? "Internal server error."
      : (err.message || "Something went wrong."),
    ...(err.details ? { details: err.details } : {})
  });
}
