
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-6">
      <div className="max-w-lg text-center">
        <h1 className="mb-4 text-7xl font-extrabold text-blue-700">
          404
        </h1>

        <h2 className="mb-4 text-3xl font-bold text-slate-900">
          Project Not Found
        </h2>

        <p className="mb-8 leading-7 text-slate-600">
          Sorry, the project you are looking for does not exist.
          Please check the project link or return to the homepage.
        </p>

        <Link
          href="/"
          className="rounded-xl bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-900"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
