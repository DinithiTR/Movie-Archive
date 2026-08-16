import { NavLink, Outlet } from 'react-router-dom';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-ink-950 text-base-content">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-ink-950/90 backdrop-blur">
        <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <NavLink
            to="/"
            className="group inline-flex items-center gap-3 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-cinema-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950"
            aria-label="Movie Archive home"
          >
            <span className="grid h-9 w-9 place-items-center border border-cinema-500/60 bg-cinema-500 text-sm font-black text-ink-950">
              MA
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-100">
              Movie Archive
            </span>
          </NavLink>

          <NavLink
            to="/"
            className={({ isActive }) =>
              `rounded-sm px-3 py-2 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-cinema-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950 ${
                isActive ? 'text-cinema-300' : 'text-stone-300 hover:text-white'
              }`
            }
          >
            Movies
          </NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
