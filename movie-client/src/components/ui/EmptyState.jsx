export default function EmptyState({ title, children }) {
  return (
    <div className="border border-white/10 bg-ink-900 px-6 py-10 text-center">
      <h2 className="text-lg font-semibold text-stone-100">{title}</h2>
      {children ? <p className="mx-auto mt-2 max-w-xl text-sm text-stone-400">{children}</p> : null}
    </div>
  );
}
