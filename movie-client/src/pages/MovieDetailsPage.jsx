import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Alert from '../components/ui/Alert';
import ArtworkImage from '../components/ui/ArtworkImage';
import EmptyState from '../components/ui/EmptyState';
import ReviewForm from '../components/reviews/ReviewForm';
import ReviewList from '../components/reviews/ReviewList';
import TrailerBlock from '../components/movies/TrailerBlock';
import { DetailsSkeleton } from '../components/ui/LoadingSkeletons';
import { getMovieByImdbId } from '../api/moviesApi';
import { asArray, getPrimaryBackdrop, getReleaseYear } from '../utils/movieUtils';

export default function MovieDetailsPage() {
  const { imdbId } = useParams();
  const [movie, setMovie] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadMovie() {
      setStatus('loading');
      setErrorMessage('');

      try {
        const data = await getMovieByImdbId(imdbId);
        if (!ignore) {
          setMovie(data);
          setReviews(asArray(data.reviewIds));
          setStatus('success');
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(error.message || 'Movie could not be loaded.');
          setStatus(error.status === 404 ? 'not-found' : 'error');
        }
      }
    }

    loadMovie();

    return () => {
      ignore = true;
    };
  }, [imdbId]);

  if (status === 'loading') {
    return <DetailsSkeleton />;
  }

  if (status === 'not-found') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState title="Movie not found">
          This movie could not be found from the backend response.
        </EmptyState>
        <Link
          to="/"
          className="btn btn-primary mt-6 min-h-0 rounded-sm px-5 py-3 text-sm text-ink-950"
        >
          Back to movies
        </Link>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Alert>{errorMessage}</Alert>
      </div>
    );
  }

  const genres = asArray(movie.genres);
  const backdrops = asArray(movie.backdrops);
  const year = getReleaseYear(movie.releaseDate);
  const backdrop = getPrimaryBackdrop(movie);

  return (
    <article>
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <ArtworkImage
          src={backdrop}
          alt=""
          loading="eager"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
          fallbackClassName="absolute inset-0 -z-20 h-full w-full"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-950 via-ink-950/78 to-ink-950/40" />

        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[14rem_1fr] lg:grid-cols-[18rem_1fr] lg:px-8 lg:py-16">
          <ArtworkImage
            src={movie.poster}
            alt={`${movie.title} poster`}
            className="aspect-[2/3] w-44 border border-white/10 object-cover shadow-soft md:w-full"
          />

          <div className="max-w-3xl self-end">
            <Link
              to="/"
              className="text-sm font-medium text-stone-300 underline-offset-4 hover:text-cinema-300 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-cinema-400"
            >
              Back to movies
            </Link>
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-6xl">
              {movie.title}
            </h1>
            <div className="mt-5 flex flex-wrap gap-2 text-sm text-stone-300">
              {year ? <span className="border border-white/10 px-3 py-1">{year}</span> : null}
              {genres.map((genre) => (
                <span key={genre} className="border border-white/10 px-3 py-1">
                  {genre}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div>
            <TrailerBlock trailerLink={movie.trailerLink} />

            {backdrops.length > 1 ? (
              <section className="mt-10">
                <h2 className="text-xl font-semibold text-stone-100">Stills</h2>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {backdrops.slice(1, 5).map((image) => (
                    <ArtworkImage
                      key={image}
                      src={image}
                      alt={`${movie.title} backdrop`}
                      className="aspect-video w-full border border-white/10 object-cover"
                    />
                  ))}
                </div>
              </section>
            ) : null}
          </div>

          <aside className="lg:pt-10">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cinema-300">
                  Reviews
                </p>
                <h2 className="mt-2 text-xl font-semibold text-stone-100">
                  {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                </h2>
              </div>
            </div>

            <div className="space-y-5">
              <ReviewForm
                imdbId={movie.imdbId}
                onReviewCreated={(review) => setReviews((currentReviews) => [...currentReviews, review])}
              />
              <ReviewList reviews={reviews} />
            </div>
          </aside>
        </div>
      </div>
    </article>
  );
}
