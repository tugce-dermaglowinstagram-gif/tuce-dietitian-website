import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { googleReviewsRouter } from "./routes/googleReviews.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3001;
const isProduction = process.env.NODE_ENV === "production";

app.disable("x-powered-by");

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/google-reviews", googleReviewsRouter);

app.use("/api", (_req, res) => {
  res.status(404).json({ error: "not_found", message: "API endpoint not found." });
});

if (isProduction) {
  const distPath = path.resolve(__dirname, "../dist");

  app.use(express.static(distPath, { index: false }));

  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api/")) {
      next();
      return;
    }
    res.sendFile(path.join(distPath, "index.html"), (err) => {
      if (err) next(err);
    });
  });
}

app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction,
  ) => {
    console.error(err);
    res.status(500).json({
      error: "internal_error",
      message: isProduction ? "Sunucu hatası oluştu." : err.message,
    });
  },
);

app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `Server running on port ${PORT} (${isProduction ? "production" : "development"})`,
  );
});
