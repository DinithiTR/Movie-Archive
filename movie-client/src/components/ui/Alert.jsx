export default function Alert({ children, tone = 'error' }) {
  const toneClass =
    tone === 'success'
      ? 'border-success/40 bg-success/10 text-success'
      : 'border-error/40 bg-error/10 text-error';

  return (
    <div className={`rounded border px-4 py-3 text-sm ${toneClass}`} role="status">
      {children}
    </div>
  );
}
