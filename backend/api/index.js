import app, { connectDB } from "../server.js";

export default async function handler(req, res) {
  try {
    if (!req.url.startsWith("/api/health") && !req.url.startsWith("/api/doc")) {
      await connectDB();
    }

    return app(req, res);
  } catch (error) {
    console.error("API bootstrap error:", error);
    return res.status(500).json({
      message: "API is not ready",
      error: process.env.NODE_ENV === "production" ? undefined : error.message,
    });
  }
}
