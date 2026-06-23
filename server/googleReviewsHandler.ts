import type { GoogleReview, GoogleReviewsResponse } from "../src/types/googleReviews.js";

const PLACE_ID = process.env.GOOGLE_PLACE_ID ?? "";
const API_KEY = process.env.GOOGLE_PLACES_API_KEY ?? "";

type GooglePlaceReview = {
  name?: string;
  relativePublishTimeDescription?: string;
  rating?: number;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: {
    displayName?: string;
    photoUri?: string;
  };
};

type GooglePlaceDetails = {
  rating?: number;
  userRatingCount?: number;
  reviews?: GooglePlaceReview[];
  error?: { message?: string };
};

function mapReview(review: GooglePlaceReview, index: number): GoogleReview {
  const text =
    review.text?.text?.trim() ||
    review.originalText?.text?.trim() ||
    "";

  return {
    id: review.name ?? `review-${index}`,
    authorName: review.authorAttribution?.displayName ?? "Google Kullanıcısı",
    rating: review.rating ?? 0,
    text,
    relativeTime: review.relativePublishTimeDescription ?? "",
    profilePhotoUrl: review.authorAttribution?.photoUri,
  };
}

export async function fetchGoogleReviews(): Promise<GoogleReviewsResponse> {
  if (!PLACE_ID || !API_KEY) {
    throw new Error(
      "Google Places API yapılandırması eksik. GOOGLE_PLACE_ID ve GOOGLE_PLACES_API_KEY ortam değişkenlerini ayarlayın.",
    );
  }

  const url = `https://places.googleapis.com/v1/places/${PLACE_ID}`;

  const response = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": API_KEY,
      "X-Goog-FieldMask": "rating,userRatingCount,reviews",
    },
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Google API hatası (${response.status}): ${body}`);
  }

  const data: GooglePlaceDetails = await response.json();

  if (data.error?.message) {
    throw new Error(data.error.message);
  }

  const reviews = (data.reviews ?? [])
    .map(mapReview)
    .filter((r) => r.text.length > 0);

  return {
    reviews,
    averageRating: data.rating,
    totalReviews: data.userRatingCount,
  };
}
