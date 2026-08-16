import { useEffect, useMemo, useState } from 'react';
import Alert from '../components/ui/Alert';
import EmptyState from '../components/ui/EmptyState';
import FeaturedMovie from '../components/movies/FeaturedMovie';
import MovieFilters from '../components/movies/MovieFilters';
import MovieGrid from '../components/movies/MovieGrid';
import { HomeSkeleton } from '../components/ui/LoadingSkeletons';
import { getMovies } from '../api/moviesApi';
import { filterMovies, getGenres } from '../utils/filterMovies';

export default function HomePage() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let ignore = false;

    async function loadMovies() {
      try {
        const data = await getMovies();
        if (!ignore) {
          setMovies(data);
          setStatus('success');
        }
      } catch (error) {
        if (!ignore) {
          setErrorMessage(error.message || 'Movies could not be loaded.');
          setStatus('error');
        }
      }
    }

    loadMovies();

    return () => {
      ignore = true;
    };
  }, []);

  const genres = useMemo(() => getGenres(movies), [movies]);
  const filteredMovies = useMemo(
    () => filterMovies(movies, searchTerm, selectedGenre),
    [movies, searchTerm, selectedGenre],
  );
  const featuredMovie = movies.find((movie) => movie.backdrops?.length) || movies[0];
  const hasFilters = Boolean(searchTerm.trim()) || selectedGenre !== 'All';

  if (status === 'loading') {
    return <HomeSkeleton />;
  }

  if (status === 'error') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <Alert>{errorMessage}</Alert>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState title="No movies available">
          The backend is running, but it returned an empty movie collection.
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <FeaturedMovie movie={featuredMovie} />

      <div className="mt-10">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cinema-300">
              Discover
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-stone-100">Movies</h2>
          </div>
          <p className="text-sm text-stone-400">
            {filteredMovies.length} of {movies.length} shown
          </p>
        </div>

        <MovieFilters
          searchTerm={searchTerm}
          selectedGenre={selectedGenre}
          genres={genres}
          onSearchChange={setSearchTerm}
          onGenreChange={setSelectedGenre}
          onClear={() => {
            setSearchTerm('');
            setSelectedGenre('All');
          }}
        />

        <div className="mt-8">
          <MovieGrid movies={filteredMovies} hasFilters={hasFilters} />
        </div>
      </div>
    </div>
  );
}
