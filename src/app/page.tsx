
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-blue-700 px-6 py-28 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.3em] text-blue-200">
            Travel Information Made Simple
          </p>

          <h1 className="max-w-4xl text-5xl font-extrabold leading-tight md:text-7xl">
            Welcome to Blue Way Bus Information System
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-blue-100">
            A project that aims to make bus travel information easier
            to access by organizing routes, schedules, fares, and
            passenger booking information in one place.
          </p>

          <Link
            href="/projects"
            className="mt-10 inline-block rounded-xl bg-white px-8 py-4 font-bold text-blue-950 shadow-lg transition hover:bg-blue-100"
          >
            Explore Our Projects
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="mb-3 text-xl font-bold text-blue-950">
            Bus Routes
          </h2>
          <p className="leading-7 text-slate-600">
            Organize and present important bus route information.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="mb-3 text-xl font-bold text-blue-950">
            Schedules
          </h2>
          <p className="leading-7 text-slate-600">
            Make bus schedule information easier for passengers to understand.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
          <h2 className="mb-3 text-xl font-bold text-blue-950">
            Fare Information
          </h2>
          <p className="leading-7 text-slate-600">
            Present fare details in a clear and organized way.
          </p>
        </div>
      </section>
    </main>
  );
}
