
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects";

type ProjectPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  // Next.js 16: await params before accessing the slug.
  const { slug } = await params;

  // Demo error route for the class activity.
  if (slug === "broken") {
    throw new Error("This project page has a demo error.");
  }

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  // Demo delay from class to show the loading screen.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-20">
      <section className="mx-auto max-w-4xl rounded-3xl border border-slate-200 bg-white p-8 shadow-sm md:p-12">
        <p className="mb-4 text-sm font-bold uppercase tracking-widest text-blue-700">
          Project Details
        </p>

        <h1 className="mb-6 text-3xl font-extrabold text-slate-900 md:text-5xl">
          {project.name}
        </h1>

        <p className="mb-10 text-lg leading-8 text-slate-600">
          {project.description}
        </p>

        <Link
          href="/projects"
          className="inline-block rounded-xl bg-blue-700 px-6 py-3 font-bold text-white transition hover:bg-blue-900"
        >
          ← Back to Projects
        </Link>
      </section>
    </main>
  );
}
