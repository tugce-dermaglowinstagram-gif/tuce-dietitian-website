export type GoogleReview = {
  id: string;
  authorName: string;
  rating: number;
  text: string;
  relativeTime: string;
  profilePhotoUrl?: string;
};

export type GoogleReviewsResponse = {
  reviews: GoogleReview[];
  averageRating?: number;
  totalReviews?: number;
};

export type GoogleReviewsError = {
  error: string;
  message: string;
};
