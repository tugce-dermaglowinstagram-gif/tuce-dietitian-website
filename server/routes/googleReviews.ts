import { Router } from "express";
import { fetchGoogleReviews } from "../googleReviewsHandler.js";

export const googleReviewsRouter = Router();

googleReviewsRouter.get("/", async (_req, res) => {
  try {
    const data = await fetchGoogleReviews();
    res.json(data);
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Bilinmeyen bir hata oluştu.";
    res.status(500).json({
      error: "google_reviews_fetch_failed",
      message,
    });
  }
});
