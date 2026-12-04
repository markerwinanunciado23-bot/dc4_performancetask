
import type { ReactNode } from "react";

export default function ProjectsLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <header className="border-b border-blue-900 bg-blue-950 px-6 py-5 text-white">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-200">
            Blue Way Information System
          </p>

          <h2 className="mt-1 text-xl font-bold">
            My Projects Section
          </h2>
        </div>
      </header>

      {children}
    </>
  );
}
