export default function MovieFilters({
  searchTerm,
  selectedGenre,
  genres,
  onSearchChange,
  onGenreChange,
  onClear,
}) {
  const hasFilters = searchTerm || selectedGenre !== 'All';

  return (
    <section aria-label="Movie filters" className="border-y border-white/10 py-5">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="w-full max-w-xl">
          <label htmlFor="movie-search" className="text-sm font-medium text-stone-200">
            Search titles
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="movie-search"
              type="search"
              value={searchTerm}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Find a movie"
              className="input input-bordered min-h-0 w-full rounded-sm border-white/10 bg-ink-900 px-4 py-3 text-sm text-stone-100 placeholder:text-stone-500 focus:border-cinema-400 focus:outline-none"
            />
            {hasFilters ? (
              <button
                type="button"
                onClick={onClear}
                className="btn min-h-0 rounded-sm border-white/10 bg-ink-850 px-4 py-3 text-sm text-stone-100 hover:border-white/20 hover:bg-ink-800"
              >
                Clear
              </button>
            ) : null}
          </div>
        </div>

        {genres.length > 0 ? (
          <div className="min-w-0 lg:max-w-[48rem]">
            <p className="mb-2 text-sm font-medium text-stone-200">Genres</p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {['All', ...genres].map((genre) => (
                <button
                  type="button"
                  key={genre}
                  onClick={() => onGenreChange(genre)}
                  className={`shrink-0 border px-3 py-2 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cinema-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 ${
                    selectedGenre === genre
                      ? 'border-cinema-500 bg-cinema-500 text-ink-950'
                      : 'border-white/10 bg-transparent text-stone-300 hover:border-white/20 hover:text-white'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
