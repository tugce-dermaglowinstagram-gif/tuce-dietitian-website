import { Card } from "../ui/Card";
import type { GoogleReview } from "../../types/googleReviews";

type TestimonialCardProps = {
  review: GoogleReview;
};

export function TestimonialCard({ review }: TestimonialCardProps) {
  return (
    <Card>
      <svg
        className="mb-4 h-6 w-6 text-sage/40"
        fill="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.29l.862 1.291a7.44 7.44 0 00-1.063 1.085 5.992 5.992 0 011.33 3.686c1.49-.388 2.9-.65 4.188-.65 1.49 0 2.613.332 3.368.998.755.666 1.133 1.64 1.133 2.922 0 1.264-.457 2.342-1.37 3.234-.914.892-2.073 1.338-3.478 1.338-1.404 0-2.563-.446-3.478-1.338-.914-.892-1.37-1.97-1.37-3.234 0-.776.155-1.47.465-2.082a4.6 4.6 0 011.24-1.508z" />
      </svg>
      <blockquote className="text-sm leading-relaxed text-olive">
        "{review.text}"
      </blockquote>
      <footer className="mt-4 flex items-center gap-3 border-t border-beige/60 pt-4">
        {review.profilePhotoUrl && (
          <img
            src={review.profilePhotoUrl}
            alt=""
            className="h-10 w-10 rounded-full object-cover ring-2 ring-beige/60"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        )}
        <div>
          <p className="font-semibold text-olive">{review.authorName}</p>
          <p className="text-xs text-olive-muted">
            {review.relativeTime}
            {review.rating > 0 && ` · ${review.rating}/5`}
          </p>
        </div>
      </footer>
    </Card>
  );
}
