import MovieCard from './MovieCard';
import EmptyState from '../ui/EmptyState';
import { getMovieId } from '../../utils/movieUtils';

export default function MovieGrid({ movies, hasFilters }) {
  if (movies.length === 0) {
    return (
      <EmptyState title={hasFilters ? 'No movies found' : 'No movies available'}>
        {hasFilters
          ? 'Try a different title search or choose another genre.'
          : 'The backend returned an empty movie collection.'}
      </EmptyState>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-5 lg:grid-cols-5 xl:grid-cols-6">
      {movies.map((movie) => (
        <MovieCard key={getMovieId(movie)} movie={movie} />
      ))}
    </div>
  );
}
