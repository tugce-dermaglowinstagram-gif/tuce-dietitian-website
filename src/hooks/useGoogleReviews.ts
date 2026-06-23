import { useEffect, useState } from "react";
import type { GoogleReview, GoogleReviewsResponse } from "../types/googleReviews";

type UseGoogleReviewsResult = {
  reviews: GoogleReview[];
  averageRating: number | null;
  totalReviews: number | null;
  loading: boolean;
  error: string | null;
};

export function useGoogleReviews(): UseGoogleReviewsResult {
  const [reviews, setReviews] = useState<GoogleReview[]>([]);
  const [averageRating, setAverageRating] = useState<number | null>(null);
  const [totalReviews, setTotalReviews] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchReviews() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("/api/google-reviews");

        if (!response.ok) {
          const body: { message?: string; error?: string } | null = await response
            .json()
            .catch(() => null);
          throw new Error(
            body?.message ?? `Request failed (${response.status})`,
          );
        }

        const data: GoogleReviewsResponse = await response.json();

        if (!cancelled) {
          setReviews(data.reviews ?? []);
          setAverageRating(data.averageRating ?? null);
          setTotalReviews(data.totalReviews ?? null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Yorumlar yüklenirken bir hata oluştu.",
          );
          setReviews([]);
          setAverageRating(null);
          setTotalReviews(null);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchReviews();

    return () => {
      cancelled = true;
    };
  }, []);

  return { reviews, averageRating, totalReviews, loading, error };
}
