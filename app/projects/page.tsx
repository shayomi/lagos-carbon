"use client";

import { useState } from "react";
import { projects, type ProjectType } from "@/lib/data/projects";
import { ProjectCard } from "@/components/ProjectCard";
import { PageHero } from "@/components/PageHero";

const allTypes: ProjectType[] = [
  "Renewable Energy",
  "Industrial",
  "Household",
  "Transport",
  "Circular Economy",
  "Agriculture",
];

export default function ProjectsPage() {
  const [activeType, setActiveType] = useState<ProjectType | "All">("All");

  const filtered =
    activeType === "All"
      ? projects
      : projects.filter((p) => p.type === activeType);

  return (
    <>
      <PageHero
        eyebrow="The Portfolio"
        heading="Projects"
        subheading="Seven high-integrity environmental projects spanning renewables, industrial decarbonisation, clean cooking, electrified transport, and circular economy."
      />

      <section className="bg-[#F7F3EC] section-pad px-4 sm:px-6 lg:px-8" aria-label="Project listings">
        <div className="max-w-7xl mx-auto">
          {/* Filter bar */}
          <div
            className="flex flex-wrap gap-2 mb-10"
            role="group"
            aria-label="Filter projects by type"
          >
            <button
              onClick={() => setActiveType("All")}
              className={`px-4 py-2 text-xs font-body font-600 rounded-sm border transition-colors ${
                activeType === "All"
                  ? "bg-[#0D3B2E] text-white border-[#0D3B2E]"
                  : "bg-white text-[#6B8F71] border-[#D4C9B0] hover:border-[#0D3B2E] hover:text-[#0D3B2E]"
              }`}
              aria-pressed={activeType === "All"}
            >
              All Projects
            </button>
            {allTypes.map((type) => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className={`px-4 py-2 text-xs font-body font-600 rounded-sm border transition-colors ${
                  activeType === type
                    ? "bg-[#0D3B2E] text-white border-[#0D3B2E]"
                    : "bg-white text-[#6B8F71] border-[#D4C9B0] hover:border-[#0D3B2E] hover:text-[#0D3B2E]"
                }`}
                aria-pressed={activeType === type}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-[#6B8F71] font-body py-16">
              No projects in this category yet.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
