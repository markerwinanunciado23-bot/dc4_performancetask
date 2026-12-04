
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-20">
      <section className="mx-auto max-w-5xl">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-700">
          About the Project
        </p>

        <h1 className="mb-6 text-4xl font-extrabold text-slate-900 md:text-5xl">
          About Blue Way Bus Information System
        </h1>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <p className="mb-5 text-lg leading-8 text-slate-600">
            Blue Way Bus Information System is a project designed to make
            bus travel information easier to access and understand.
            It focuses on presenting useful information about bus routes,
            schedules, fares, and passenger bookings.
          </p>

          <p className="mb-5 leading-8 text-slate-600">
            The goal of this project is to provide passengers with a
            convenient way to view travel information while helping make
            transportation services more organized.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-blue-50 p-6">
              <h2 className="mb-2 text-xl font-bold text-blue-950">
                Our Goal
              </h2>
              <p className="text-slate-600">
                Make bus information easier to access through a simple
                and organized website.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-100 p-6">
              <h2 className="mb-2 text-xl font-bold text-slate-900">
                Our Focus
              </h2>
              <p className="text-slate-600">
                Routes, schedules, fares, and passenger information.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
