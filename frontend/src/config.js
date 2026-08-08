// Central place for values that used to be hardcoded across components.
// Override via a frontend/.env file (see frontend/.env.example);
// the defaults match the original local-development setup.

export const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:5000";

// Unsigned Cloudinary upload used for profile pictures at sign-up.
export const CLOUDINARY_UPLOAD_URL =
  process.env.REACT_APP_CLOUDINARY_UPLOAD_URL ||
  "https://api.cloudinary.com/v1_1/dloccscas/image/upload";

export const CLOUDINARY_UPLOAD_PRESET =
  process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET || "tdgzjxy8";
