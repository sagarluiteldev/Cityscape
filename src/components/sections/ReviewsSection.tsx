import { Fragment } from "react";
import { REVIEWS_DATA, SITE_INFO, type ReviewItem } from "../../data/apartment";
import { LaurelLeft, LaurelRight, Star2Icon } from "../icons/SvgIcons";
import { AnimatedCounter } from "../ui/AnimatedCounter";
import { Button } from "../ui/Button";
import { Caption } from "../ui/Caption";
import "./sections.css";

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="cs-review-card reveal-card-scale">
      <div className="cs-review-card__top">
        <div className="cs-review-card__user">
          <img
            src={review.avatar}
            alt={review.name}
            className="cs-review-card__avatar"
            draggable={false}
          />
          <div className="cs-review-card__user-meta">
            <p className="text-body-md">{review.name}</p>
            <p className="cs-review-card__meta text-body-md">
              {review.location}
            </p>
          </div>
        </div>

        <div className="cs-review-card__rating" aria-label={`Rated ${review.rating} out of 5`}>
          <span className="text-body-xs">{review.rating}</span>
          <Star2Icon size={14} />
        </div>
      </div>

      <p className="cs-review-card__comment text-body-md">{review.comment}</p>
      <p className="cs-review-card__date text-body-xs">{review.date}</p>
    </article>
  );
}

export function ReviewsSection() {
  const col1 = REVIEWS_DATA.items.filter((item) => item.column === 1);
  const col2 = REVIEWS_DATA.items.filter((item) => item.column === 2);
  const col3 = REVIEWS_DATA.items.filter((item) => item.column === 3);

  return (
    <section id="reviews" className="cs-reviews">
      <div className="section-container">
        <div className="cs-reviews__content">
          <div className="cs-reviews__summary">
            <div className="cs-reviews__hero">
              <div className="reveal-fade">
                <Caption text={REVIEWS_DATA.caption} theme="dark" />
              </div>

              <div className="cs-reviews__laurel-score reveal-fade">
                <LaurelLeft className="cs-reviews__laurel-svg" />
                <AnimatedCounter
                  end={REVIEWS_DATA.overallRating}
                  decimals={2}
                  className="text-display-lg"
                />
                <LaurelRight className="cs-reviews__laurel-svg" />
              </div>

              <p className="cs-reviews__subtitle text-body-lg reveal-chars">
                {REVIEWS_DATA.subtitle}
              </p>
            </div>

            <div className="cs-reviews__categories reveal-fade">
              {REVIEWS_DATA.scores.map((scoreItem, index) => (
                <Fragment key={scoreItem.label}>
                  <div className="cs-reviews__cat-item">
                    <p className="text-body-lg">{scoreItem.score}</p>
                    <p className="cs-reviews__cat-label text-body-xs">
                      {scoreItem.label}
                    </p>
                  </div>
                  {index < REVIEWS_DATA.scores.length - 1 && (
                    <div className="cs-reviews__cat-divider hidden-mobile" />
                  )}
                </Fragment>
              ))}
            </div>
          </div>

          <div className="cs-reviews__body">
            <div className="cs-reviews__columns">
              <div className="cs-reviews__col">
                {col1.map((review) => (
                  <ReviewCard key={review.name} review={review} />
                ))}
              </div>

              <div className="cs-reviews__col hidden-mobile">
                {col2.map((review) => (
                  <ReviewCard key={review.name} review={review} />
                ))}
              </div>

              <div className="cs-reviews__col hidden-tablet hidden-mobile">
                {col3.map((review) => (
                  <ReviewCard key={review.name} review={review} />
                ))}
              </div>
            </div>

            <div className="reveal-fade">
              <Button
                label={REVIEWS_DATA.viewAllLabel}
                href={SITE_INFO.airbnbUrl}
                variant="secondary-dark"
                newTab
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
