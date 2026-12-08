import FavoriteButton from "./favorite-button";
import { projects } from "@/lib/projects";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project = projects.find(
    (item) => item.slug === slug
  );

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-16">
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-lg md:p-12">

        <Link
          href="/projects"
          className="mb-8 inline-block font-medium text-blue-700 hover:text-blue-900"
        >
          ← Back to Projects
        </Link>

        <div className="mb-6">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
            Blue Way Project
          </span>
        </div>

        <h1 className="mb-6 text-3xl font-bold text-blue-950 md:text-5xl">
          {project.name}
        </h1>

        <p className="text-lg leading-8 text-gray-600">
          {project.description}
        </p>

        {/* Favorite Button */}
        <FavoriteButton />

      </div>
    </main>
  );
}
