import { Link } from 'react-router-dom';
import ArtworkImage from '../ui/ArtworkImage';
import { asArray, getReleaseYear } from '../../utils/movieUtils';

export default function MovieCard({ movie }) {
  const genres = asArray(movie.genres);
  const year = getReleaseYear(movie.releaseDate);

  return (
    <article>
      <Link
        to={`/movies/${movie.imdbId}`}
        className="group block rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-cinema-400 focus-visible:ring-offset-4 focus-visible:ring-offset-ink-950"
      >
        <div className="overflow-hidden border border-white/10 bg-ink-900">
          <ArtworkImage
            src={movie.poster}
            alt={`${movie.title} poster`}
            className="aspect-[2/3] w-full object-cover transition duration-300 group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </div>
        <div className="pt-3">
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-stone-100 group-hover:text-cinema-300">
            {movie.title}
          </h3>
          <p className="mt-1 truncate text-xs text-stone-400">
            {[year, genres.slice(0, 2).join(', ')].filter(Boolean).join(' · ')}
          </p>
        </div>
      </Link>
    </article>
  );
}
