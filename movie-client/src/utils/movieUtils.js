export function asArray(value) {
  return Array.isArray(value) ? value.filter(Boolean) : [];
}

export function getReleaseYear(releaseDate) {
  if (!releaseDate || typeof releaseDate !== 'string') {
    return '';
  }

  return releaseDate.slice(0, 4);
}

export function getPrimaryBackdrop(movie) {
  return asArray(movie?.backdrops)[0] || movie?.poster || '';
}

export function getReviewId(review, index) {
  if (typeof review?.id === 'string') {
    return review.id;
  }

  if (review?.id?.timestamp) {
    return `${review.id.timestamp}-${index}`;
  }

  return `review-${index}`;
}

export function getMovieId(movie) {
  return movie?.imdbId || movie?.id?.timestamp || movie?.title;
}

export function getTrailerEmbedUrl(trailerLink) {
  if (!trailerLink || typeof trailerLink !== 'string') {
    return '';
  }

  try {
    const url = new URL(trailerLink);
    const host = url.hostname.replace(/^www\./, '');

    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const id = url.searchParams.get('v');
      return id ? `https://www.youtube.com/embed/${id}` : '';
    }

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id ? `https://www.youtube.com/embed/${id}` : '';
    }

    if (host === 'vimeo.com') {
      const id = url.pathname.split('/').filter(Boolean)[0];
      return id ? `https://player.vimeo.com/video/${id}` : '';
    }
  } catch {
    return '';
  }

  return '';
}
