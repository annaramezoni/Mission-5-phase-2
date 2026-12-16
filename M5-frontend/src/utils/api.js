export const RENDER_API_URL = "https://z-journey-hub-backend.onrender.com";

export const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? RENDER_API_URL : "");
