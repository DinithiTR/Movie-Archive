import { Link } from 'react-router-dom';
import EmptyState from '../components/ui/EmptyState';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <EmptyState title="Page not found">
        The route you opened does not exist in this movie application.
      </EmptyState>
      <Link
        to="/"
        className="btn btn-primary mt-6 min-h-0 rounded-sm px-5 py-3 text-sm text-ink-950"
      >
        Back to movies
      </Link>
    </div>
  );
}
