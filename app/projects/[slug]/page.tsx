import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, Tag, Cpu } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { projects } from "@/lib/data/projects";
import { ProjectCard } from "@/components/ProjectCard";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
  };
}

const statusColors: Record<string, string> = {
  Pilot: "bg-[#C9A84C]/15 text-[#C9A84C] border-[#C9A84C]/30",
  Active: "bg-[#1B5E45]/20 text-[#2D7A5A] border-[#2D7A5A]/30",
  Pipeline: "bg-[#B85C38]/15 text-[#B85C38] border-[#B85C38]/30",
};

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const related = projects.filter((p) => p.slug !== slug && p.type === project.type).slice(0, 3);
  const others = related.length < 3
    ? [...related, ...projects.filter((p) => p.slug !== slug && p.type !== project.type)].slice(0, 3)
    : related;

  return (
    <>
      {/* Hero */}
      <section className="mesh-dark pt-36 pb-16 px-4 sm:px-6 lg:px-8" aria-label="Project header">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white text-sm font-body mb-8 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] rounded-sm"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Link>

          <div className="flex flex-wrap gap-3 mb-6">
            <Badge
              variant="outline"
              className={`text-xs font-body font-500 px-3 py-1 rounded-sm ${statusColors[project.status]}`}
            >
              {project.status}
            </Badge>
            <Badge
              variant="outline"
              className="text-xs font-body font-500 px-3 py-1 rounded-sm bg-white/10 text-white/60 border-white/20"
            >
              {project.type}
            </Badge>
          </div>

          <h1 className="font-heading font-600 text-h1 text-white max-w-3xl mb-4 leading-tight">
            {project.name}
          </h1>
          <p className="text-lead font-body text-white/60 max-w-2xl leading-relaxed">
            {project.description}
          </p>
        </div>
      </section>

      {/* Detail body */}
      <section className="bg-[#F7F3EC] section-pad px-4 sm:px-6 lg:px-8" aria-label="Project details">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Highlight */}
              <div className="bg-[#0D3B2E] rounded-lg p-6 text-white">
                <div className="w-6 h-0.5 bg-[#C9A84C] mb-3" />
                <p className="font-heading font-500 text-h3 text-white italic leading-snug">
                  {project.highlight}
                </p>
              </div>

              {/* Rationale */}
              <div>
                <h2 className="font-heading font-600 text-h3 text-[#0A1A12] mb-4">
                  Why This Project?
                </h2>
                <p className="font-body text-[#6B8F71] leading-relaxed">{project.rationale}</p>
              </div>

              <Separator className="bg-[#D4C9B0]" />

              {/* MRV section */}
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-sm bg-[#C9A84C]/15 flex items-center justify-center">
                    <Cpu className="h-4 w-4 text-[#C9A84C]" aria-hidden="true" />
                  </div>
                  <h2 className="font-heading font-600 text-h3 text-[#0A1A12]">
                    How MRV Works
                  </h2>
                </div>
                <div className="bg-white rounded-lg border border-[#D4C9B0] p-6">
                  <p className="font-body text-[#6B8F71] leading-relaxed mb-4">
                    {project.mrvApproach}
                  </p>
                  <div className="bg-[#F7F3EC] rounded-sm p-4">
                    <span className="text-xs font-body font-600 text-[#C9A84C] uppercase tracking-widest block mb-1">
                      Denominator Integration
                    </span>
                    <p className="text-sm font-body text-[#6B8F71]">
                      All MRV processes are powered by Denominator's KANA Hub — using NatureScript™
                      workflows, AI-driven anomaly detection, and the KANA Registry for automated
                      certification and credit issuance.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-lg border border-[#D4C9B0] p-6 sticky top-24">
                <h3 className="font-heading font-600 text-[1rem] text-[#0A1A12] mb-5">
                  Project Details
                </h3>

                {[
                  { icon: Tag, label: "Partner", value: project.partner },
                  { icon: MapPin, label: "Location", value: project.location },
                  { icon: Tag, label: "Methodology", value: project.methodology },
                  { icon: Tag, label: "Expected Credits", value: project.expectedCredits },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="py-3 border-b border-[#EDE7D9] last:border-0">
                    <div className="flex items-start gap-3">
                      <Icon className="h-4 w-4 text-[#C9A84C] mt-0.5 flex-shrink-0" aria-hidden="true" />
                      <div>
                        <span className="text-xs font-body font-600 text-[#9EB5A3] uppercase tracking-wide block mb-0.5">
                          {label}
                        </span>
                        <span className="text-sm font-body text-[#0A1A12]">{value}</span>
                      </div>
                    </div>
                  </div>
                ))}

                <Link
                  href="/invest"
                  className="mt-6 flex items-center justify-center gap-2 w-full py-3 bg-[#0D3B2E] text-white text-sm font-body font-600 rounded-sm hover:bg-[#1B5E45] transition-colors"
                >
                  Express Interest <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related projects */}
      {others.length > 0 && (
        <section className="bg-white section-pad px-4 sm:px-6 lg:px-8" aria-label="Related projects">
          <div className="max-w-7xl mx-auto">
            <h2 className="font-heading font-600 text-h2 text-[#0A1A12] mb-8">
              Related Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {others.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
