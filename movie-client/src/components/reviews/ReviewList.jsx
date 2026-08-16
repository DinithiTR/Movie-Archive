import EmptyState from '../ui/EmptyState';
import { getReviewId } from '../../utils/movieUtils';

export default function ReviewList({ reviews }) {
  if (reviews.length === 0) {
    return (
      <EmptyState title="No reviews yet">
        Be the first to add a review for this movie.
      </EmptyState>
    );
  }

  return (
    <div className="space-y-3">
      {reviews.map((review, index) => (
        <article
          key={getReviewId(review, index)}
          className="border border-white/10 bg-ink-900 px-4 py-4 sm:px-5"
        >
          <p className="whitespace-pre-wrap break-words text-sm leading-6 text-stone-200">
            {review.body}
          </p>
        </article>
      ))}
    </div>
  );
}
