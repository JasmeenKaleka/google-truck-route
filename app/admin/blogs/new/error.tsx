"use client";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  return (
    <div className="p-6">
      <h2>Something went wrong</h2>

      <p>{error.message}</p>

      <button onClick={reset}>
        Try Again
      </button>
    </div>
  );
}