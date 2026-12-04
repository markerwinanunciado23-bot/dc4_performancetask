
"use client";

export default function Error({
  error,
}: {
  error: Error & { digest?: string };
}) {
  function retry() {
    window.location.reload();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-lg rounded-3xl border border-red-200 bg-white p-10 text-center shadow-sm">
        <h1 className="mb-4 text-3xl font-extrabold text-red-700">
          Something Went Wrong!
        </h1>

        <p className="mb-6 text-slate-600">
          We encountered an error while loading this project.
        </p>

        <p className="mb-8 rounded-xl bg-red-50 p-4 text-sm text-red-700">
          {error.message}
        </p>

        <button
          onClick={retry}
          className="rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-900"
        >
          Try Again
        </button>
      </div>
    </main>
  );
}
