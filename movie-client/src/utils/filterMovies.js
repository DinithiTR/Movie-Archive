import { asArray } from './movieUtils';

export function getGenres(movies) {
  const genres = movies.flatMap((movie) => asArray(movie.genres));
  return [...new Set(genres)].sort((a, b) => a.localeCompare(b));
}

export function filterMovies(movies, searchTerm, selectedGenre) {
  const normalizedSearch = searchTerm.trim().toLowerCase();

  return movies.filter((movie) => {
    const title = movie.title?.toLowerCase() ?? '';
    const genres = asArray(movie.genres);
    const matchesSearch = !normalizedSearch || title.includes(normalizedSearch);
    const matchesGenre = selectedGenre === 'All' || genres.includes(selectedGenre);

    return matchesSearch && matchesGenre;
  });
}
