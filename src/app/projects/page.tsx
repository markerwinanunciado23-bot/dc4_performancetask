
const projects = [
  {
    title: "Blue Way Bus Information System",
    category: "Main Project",
    description:
      "A transportation information system focused on bus routes, schedules, fares, and passenger bookings.",
    status: "Featured Project",
  },
  {
    title: "Route and Schedule Information",
    category: "System Module",
    description:
      "A project module for organizing route details and displaying available bus schedules.",
    status: "Project Feature",
  },
  {
    title: "Passenger Booking Information",
    category: "System Module",
    description:
      "A project module focused on presenting passenger booking information in an organized way.",
    status: "Project Feature",
  },
];

export const metadata = {
  title: "Projects | Blue Way",
  description: "Projects and modules of the Blue Way Bus Information System.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-20">
      <section className="mx-auto max-w-6xl">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-blue-700">
          What We Are Building
        </p>

        <h1 className="mb-4 text-4xl font-extrabold text-slate-900 md:text-5xl">
          Our Projects
        </h1>

        <p className="mb-10 max-w-2xl text-lg leading-8 text-slate-600">
          Explore the main project and its important system areas.
          Each one supports the goal of making bus travel information
          easier to access.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.title}
              className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
                {project.category}
              </span>

              <h2 className="mb-3 mt-6 text-2xl font-bold text-slate-900">
                {project.title}
              </h2>

              <p className="mb-6 leading-7 text-slate-600">
                {project.description}
              </p>

              <p className="text-sm font-semibold text-blue-700">
                {project.status}
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
