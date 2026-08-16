import { getTrailerEmbedUrl } from '../../utils/movieUtils';

export default function TrailerBlock({ trailerLink }) {
  if (!trailerLink) {
    return null;
  }

  const embedUrl = getTrailerEmbedUrl(trailerLink);

  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold text-stone-100">Trailer</h2>
      {embedUrl ? (
        <div className="mt-4 aspect-video overflow-hidden border border-white/10 bg-ink-900">
          <iframe
            src={embedUrl}
            title="Movie trailer"
            className="h-full w-full"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <a
          href={trailerLink}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline mt-4 min-h-0 rounded-sm border-white/15 px-5 py-3 text-sm text-stone-100 hover:border-cinema-400 hover:bg-cinema-500 hover:text-ink-950"
        >
          Watch trailer
        </a>
      )}
    </section>
  );
}
