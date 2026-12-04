
export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="text-center">
        <div className="mx-auto mb-6 h-12 w-12 animate-spin rounded-full border-4 border-blue-200 border-t-blue-700"></div>

        <h2 className="mb-2 text-2xl font-bold text-slate-900">
          Loading Project...
        </h2>

        <p className="text-slate-600">
          Please wait while we prepare your project information.
        </p>
      </div>
    </main>
  );
}
