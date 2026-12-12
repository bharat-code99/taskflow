export default function Spinner({ className = "h-8 w-8" }) {
  return (
    <div
      role="status"
      aria-label="loading"
      className={`animate-spin rounded-full border-3 broder-gray-300 border-t-indigo-600 ${className}`}
    />
  );
}

export function FullPageSpinner() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Spinner className="h-12 w-12" />
    </div>
  );
}
