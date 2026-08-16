import { useState } from 'react';
import Alert from '../ui/Alert';
import { createReview } from '../../api/moviesApi';

const MIN_REVIEW_LENGTH = 10;
const MAX_REVIEW_LENGTH = 800;

export default function ReviewForm({ imdbId, onReviewCreated }) {
  const [reviewBody, setReviewBody] = useState('');
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const trimmedReview = reviewBody.trim();
  const isValid =
    trimmedReview.length >= MIN_REVIEW_LENGTH && trimmedReview.length <= MAX_REVIEW_LENGTH;
  const isSubmitting = status === 'submitting';

  async function handleSubmit(event) {
    event.preventDefault();

    if (!isValid || isSubmitting) {
      return;
    }

    setStatus('submitting');
    setMessage('');

    try {
      const review = await createReview(imdbId, trimmedReview);
      onReviewCreated(review);
      setReviewBody('');
      setStatus('success');
      setMessage('Review added.');
    } catch (error) {
      setStatus('error');
      setMessage(error.message || 'Review could not be added. Please try again.');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="border border-white/10 bg-ink-900 p-4 sm:p-5">
      <div className="flex items-end justify-between gap-4">
        <label htmlFor="review-body" className="text-sm font-medium text-stone-100">
          Add a review
        </label>
        <span className="text-xs text-stone-500">
          {trimmedReview.length}/{MAX_REVIEW_LENGTH}
        </span>
      </div>
      <textarea
        id="review-body"
        value={reviewBody}
        onChange={(event) => setReviewBody(event.target.value)}
        minLength={MIN_REVIEW_LENGTH}
        maxLength={MAX_REVIEW_LENGTH}
        rows={5}
        placeholder="Share a concise review"
        className="textarea textarea-bordered mt-3 w-full rounded-sm border-white/10 bg-ink-950 text-sm leading-6 text-stone-100 placeholder:text-stone-500 focus:border-cinema-400 focus:outline-none"
        aria-describedby="review-help"
      />
      <p id="review-help" className="mt-2 text-xs text-stone-500">
        Reviews must be between {MIN_REVIEW_LENGTH} and {MAX_REVIEW_LENGTH} characters.
      </p>

      {message ? (
        <div className="mt-4" aria-live="polite">
          <Alert tone={status === 'success' ? 'success' : 'error'}>{message}</Alert>
        </div>
      ) : null}

      <div className="mt-4 flex justify-end">
        <button
          type="submit"
          disabled={!isValid || isSubmitting}
          className="btn btn-primary min-h-0 rounded-sm px-5 py-3 text-sm font-semibold text-ink-950 disabled:border-white/10 disabled:bg-ink-800 disabled:text-stone-500"
        >
          {isSubmitting ? 'Submitting' : 'Submit review'}
        </button>
      </div>
    </form>
  );
}
