const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? '';

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
  } catch {
    throw new ApiError('The movie service is unavailable. Check that the backend is running.');
  }

  if (!response.ok) {
    throw new ApiError('The movie service returned an error. Please try again.', response.status);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function getMovies() {
  const movies = await request('/api/v1/movies');
  return Array.isArray(movies) ? movies : [];
}

export async function getMovieByImdbId(imdbId) {
  const movie = await request(`/api/v1/movies/${encodeURIComponent(imdbId)}`);

  if (!movie || !movie.imdbId) {
    throw new ApiError('Movie not found.', 404);
  }

  return movie;
}

export async function createReview(imdbId, reviewBody) {
  return request('/api/v1/reviews', {
    method: 'POST',
    body: JSON.stringify({ imdbId, reviewBody }),
  });
}

export { ApiError };
