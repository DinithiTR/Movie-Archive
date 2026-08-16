import { Link } from 'react-router-dom';
import ArtworkImage from '../ui/ArtworkImage';
import { asArray, getPrimaryBackdrop, getReleaseYear } from '../../utils/movieUtils';

export default function FeaturedMovie({ movie }) {
  if (!movie) {
    return null;
  }

  const genres = asArray(movie.genres);
  const year = getReleaseYear(movie.releaseDate);
  const backdrop = getPrimaryBackdrop(movie);

  return (
    <section className="relative isolate overflow-hidden border border-white/10 bg-ink-900">
      <ArtworkImage
        src={backdrop}
        alt=""
        loading="eager"
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
        fallbackClassName="absolute inset-0 -z-20 h-full w-full"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-950 via-ink-950/78 to-ink-950/30" />
      <div className="grid min-h-72 items-end px-5 py-8 sm:min-h-80 sm:px-8 lg:grid-cols-[1fr_17rem] lg:gap-10 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cinema-300">
            Featured
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-white sm:text-5xl">
            {movie.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-stone-300">
            {year ? <span>{year}</span> : null}
            {genres.slice(0, 3).map((genre) => (
              <span key={genre} className="border-l border-white/20 pl-2">
                {genre}
              </span>
            ))}
          </div>
          <Link
            to={`/movies/${movie.imdbId}`}
            className="btn btn-primary mt-7 min-h-0 rounded-sm px-5 py-3 text-sm font-semibold text-ink-950 focus-visible:outline-cinema-300"
          >
            View details
          </Link>
        </div>

        <ArtworkImage
          src={movie.poster}
          alt={`${movie.title} poster`}
          className="mt-8 hidden aspect-[2/3] w-full border border-white/10 object-cover shadow-soft lg:block"
        />
      </div>
    </section>
  );
}
