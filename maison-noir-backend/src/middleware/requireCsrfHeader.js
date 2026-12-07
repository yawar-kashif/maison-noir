import { ApiError } from "../utils/apiError.js";

// Require a non-simple custom header on cookie-authenticated write requests.
// CORS is also restricted to the exact frontend origin.
export function requireCsrfHeader(req, res, next) {
  if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();
  if (req.get("x-requested-with") !== "XMLHttpRequest") {
    return next(new ApiError(403, "Missing required request header."));
  }
  next();
}
