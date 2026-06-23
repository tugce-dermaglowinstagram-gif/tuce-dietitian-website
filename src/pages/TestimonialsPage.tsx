import { SEO } from "../components/layout/SEO";
import { PageHero } from "../components/ui/PageHero";
import { TestimonialCard } from "../components/testimonials/TestimonialCard";
import { useGoogleReviews } from "../hooks/useGoogleReviews";
import { useLanguage } from "../context/LanguageContext";

export function TestimonialsPage() {
  const { t, language } = useLanguage();
  const page = t.testimonialsPage;
  const { reviews, averageRating, totalReviews, loading, error } =
    useGoogleReviews();

  const loadingText =
    language === "tr" ? "Yorumlar yükleniyor..." : "Loading reviews...";
  const errorTitle =
    language === "tr"
      ? "Yorumlar yüklenemedi"
      : "Could not load reviews";
  const emptyText =
    language === "tr"
      ? "Henüz Google yorumu bulunmuyor."
      : "No Google reviews found yet.";
  const googleNote =
    language === "tr"
      ? "Yorumlar Google üzerinden alınmaktadır."
      : "Reviews are sourced from Google.";

  return (
    <>
      <SEO meta={t.meta.testimonials} />
      <PageHero eyebrow={page.eyebrow} title={page.title} intro={page.intro} />

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
          {loading && (
            <div className="flex flex-col items-center justify-center py-20">
              <div
                className="h-10 w-10 animate-spin rounded-full border-2 border-beige-dark border-t-sage"
                aria-hidden="true"
              />
              <p className="mt-4 text-sm text-olive-muted">{loadingText}</p>
            </div>
          )}

          {!loading && error && (
            <div
              className="mx-auto max-w-xl rounded-2xl bg-off-white px-6 py-10 text-center shadow-sm ring-1 ring-beige/60"
              role="alert"
            >
              <p className="font-semibold text-olive">{errorTitle}</p>
              <p className="mt-2 text-sm text-olive-muted">{error}</p>
            </div>
          )}

          {!loading && !error && reviews.length === 0 && (
            <p className="py-20 text-center text-sm text-olive-muted">
              {emptyText}
            </p>
          )}

          {!loading && !error && reviews.length > 0 && (
            <>
              {(averageRating != null || totalReviews != null) && (
                <div className="mb-10 flex flex-col items-center gap-1 text-center">
                  {averageRating != null && (
                    <p className="text-3xl font-semibold text-olive">
                      {averageRating.toFixed(1)}
                      <span className="ml-1 text-lg text-olive-muted">/ 5</span>
                    </p>
                  )}
                  {totalReviews != null && (
                    <p className="text-sm text-olive-muted">
                      {language === "tr"
                        ? `${totalReviews} Google yorumu`
                        : `${totalReviews} Google reviews`}
                    </p>
                  )}
                </div>
              )}

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {reviews.map((review) => (
                  <TestimonialCard key={review.id} review={review} />
                ))}
              </div>
            </>
          )}

          <p className="mt-12 text-center text-sm text-olive-muted">
            {googleNote} {page.note}
          </p>
        </div>
      </section>
    </>
  );
}
