"use client";

import { useEffect, useState } from "react";
import { Star, ExternalLink, MessageSquarePlus } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GoogleIcon } from "@/components/ui/BrandIcons";
import { siteConfig } from "@/config/site";

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  source?: string;
}

const STORAGE_KEY = "mela-cafe-user-reviews";

const existingReviews: Review[] = [
  {
    id: "rev-1",
    author: "Emily Henderson",
    rating: 5,
    date: "Nov 2026",
    source: "Google",
    comment:
      "Great food and really friendly service! Would definitely recommend. Great selection of Indian sweets and all vegetarian Panjabi food, and everything we tried tasted fresh and delicious. Staff was friendly too and highly knowledgeable about their products. Plenty of seating, so it's perfect for bringing the whole family. Will definitely be back! Great to see a good local family business in the area!",
  },
  {
    id: "rev-2",
    author: "Daria",
    rating: 5,
    date: "Nov 2026",
    source: "Google",
    comment:
      "I had an incredible meal at Mela Punjab in Windsor! Everything tastes so fresh and genuinely homemade—you can really tell the care that goes into the cooking. The Saag with Makki di Roti and Paneer with plain Parontha completely blew my mind; easily one of the best authentic Punjabi meals I’ve had in a long time. If you're in Windsor and craving proper, flavourful Indian food, this place is an absolute must-visit!",
  },
  {
    id: "rev-3",
    author: "Manjit Grewal",
    rating: 5,
    date: "Dec 2026",
    source: "Google",
    comment:
      "What a lovely hidden gem in Windsor. Great service with a punjabi smile! Quality and taste of food is top notch. I will 100% recommend.",
  },
  {
    id: "rev-4",
    author: "Malvinder Singh",
    rating: 5,
    date: "Nov 2026",
    source: "Google",
    comment:
      "I had a wonderful experience at this restaurant. The food was delicious, freshly prepared, and beautifully presented. The portion sizes were generous, and everything we ordered was full of flavour.",
  },
  {
    id: "rev-5",
    author: "Albert O'Reilly",
    rating: 5,
    date: "Nov 2026",
    source: "Google",
    comment:
      "I have been here on three occasions so far, very nice food and very friendly helpful staff. I will look forward to trying different dishes.",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-4 w-4 ${
            star <= rating ? "fill-gold text-gold" : "fill-transparent text-charcoal/25"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const [userReviews, setUserReviews] = useState<Review[]>([]);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable after hydration
        setUserReviews(JSON.parse(saved));
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const allReviews = [...userReviews, ...existingReviews];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    const newReview: Review = {
      id: `user-${Date.now()}`,
      author: name.trim(),
      rating,
      date: "Just now",
      source: "Guest",
      comment: comment.trim(),
    };

    const updated = [newReview, ...userReviews];
    setUserReviews(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }

    setName("");
    setRating(5);
    setComment("");
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <section id="reviews" className="bg-cream py-20 sm:py-28">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            eyebrow="Guest Reviews"
            title="Loved by our community"
            description="21 reviews on Google — here is what some of our guests say."
          />
          <a
            href={siteConfig.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-forest/20 bg-white px-5 py-2.5 text-sm font-medium text-charcoal shadow-sm transition-colors hover:border-gold hover:bg-cream-dark"
          >
            <GoogleIcon className="h-5 w-5 shrink-0" />
            <span>Read all 21 or write a review on Google</span>
            <ExternalLink className="h-4 w-4 text-saffron" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 mb-14">
          {allReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-charcoal/10 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <StarRating rating={review.rating} />
                  {review.source && (
                    <span className="rounded-full bg-cream-dark px-2.5 py-0.5 text-xs font-medium text-charcoal-muted">
                      {review.source}
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-charcoal/85">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-charcoal/10 flex items-center justify-between text-xs text-charcoal-muted">
                <span className="font-semibold text-charcoal">{review.author}</span>
                <span>{review.date}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto max-w-2xl rounded-2xl border border-charcoal/10 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2.5 mb-2">
            <MessageSquarePlus className="h-5 w-5 text-saffron" aria-hidden="true" />
            <h3 className="font-serif text-2xl text-charcoal">Leave a Review</h3>
          </div>
          <p className="text-sm text-charcoal-muted mb-6">
            Share your experience at Mela Panjabi Kitchen. Reviews posted here are saved only on this device. To share yours publicly, please use the Google link above.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-1.5">
                Your Rating
              </label>
              <div className="-ml-2.5 flex items-center sm:ml-0 sm:gap-1.5">
                {[1, 2, 3, 4, 5].map((star) => {
                  const active = star <= (hoverRating || rating);
                  return (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      aria-label={`Rate ${star} out of 5 stars`}
                      className="p-2.5 transition-transform sm:p-1 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron rounded"
                    >
                      <Star
                        className={`h-6 w-6 ${
                          active ? "fill-gold text-gold" : "fill-transparent text-charcoal/25"
                        }`}
                      />
                    </button>
                  );
                })}
                <span className="ml-2 text-sm text-charcoal-muted">{rating} / 5</span>
              </div>
            </div>

            <div>
              <label htmlFor="review-name" className="block text-sm font-medium text-charcoal mb-1.5">
                Your Name
              </label>
              <input
                id="review-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Priya S."
                className="w-full rounded-xl border border-charcoal/15 bg-cream-light px-4 py-2.5 text-base sm:text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>

            <div>
              <label htmlFor="review-comment" className="block text-sm font-medium text-charcoal mb-1.5">
                Your Comment
              </label>
              <textarea
                id="review-comment"
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Tell us about your favourite dish, chai, or mithāī..."
                className="w-full rounded-xl border border-charcoal/15 bg-cream-light px-4 py-2.5 text-base sm:text-sm text-charcoal placeholder:text-charcoal-muted/60 focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
              />
            </div>

            <div className="flex items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="min-h-11 rounded-full bg-forest px-6 py-2.5 text-sm font-medium text-cream shadow-sm transition-colors hover:bg-forest-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron"
              >
                Post Review
              </button>
              {submitted && (
                <p className="text-sm font-medium text-saffron">
                  Thank you! Your review is saved on this device.
                </p>
              )}
            </div>
          </form>
        </div>
      </Container>
    </section>
  );
}
