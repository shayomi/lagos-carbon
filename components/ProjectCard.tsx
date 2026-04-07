import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/data/projects";

const statusColors: Record<string, string> = {
  Pilot: "bg-[#C9A84C]/15 text-[#C9A84C] border-[#C9A84C]/30",
  Active: "bg-[#1B5E45]/20 text-[#2D7A5A] border-[#2D7A5A]/30",
  Pipeline: "bg-[#B85C38]/15 text-[#B85C38] border-[#B85C38]/30",
};

const typeColors: Record<string, string> = {
  "Renewable Energy": "bg-[#0D3B2E]/10 text-[#0D3B2E] border-[#0D3B2E]/20",
  Industrial: "bg-slate-100 text-slate-700 border-slate-200",
  Household: "bg-amber-50 text-amber-800 border-amber-200",
  Transport: "bg-blue-50 text-blue-800 border-blue-200",
  "Circular Economy": "bg-teal-50 text-teal-800 border-teal-200",
  Agriculture: "bg-lime-50 text-lime-800 border-lime-200",
};

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group card-lift block bg-white rounded-lg border border-[#D4C9B0] overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]"
      aria-label={`View ${project.name} project details`}
    >
      {/* Colour band */}
      <div className="h-1 bg-gradient-to-r from-[#0D3B2E] via-[#C9A84C] to-[#1B5E45]" />

      <div className="p-6">
        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge
            variant="outline"
            className={`text-xs font-body font-500 px-2 py-0.5 rounded-sm ${typeColors[project.type] ?? ""}`}
          >
            {project.type}
          </Badge>
          <Badge
            variant="outline"
            className={`text-xs font-body font-500 px-2 py-0.5 rounded-sm ${statusColors[project.status] ?? ""}`}
          >
            {project.status}
          </Badge>
        </div>

        <h3 className="font-heading font-600 text-[1.2rem] text-[#0A1A12] mb-2 group-hover:text-[#0D3B2E] transition-colors leading-snug">
          {project.shortName}
        </h3>
        <p className="text-sm font-body text-[#6B8F71] mb-4 leading-relaxed line-clamp-3">
          {project.description}
        </p>

        {/* Partner + credits */}
        <div className="flex items-center justify-between pt-4 border-t border-[#EDE7D9]">
          <span className="text-xs font-body text-[#9EB5A3]">{project.partner}</span>
          <span className="flex items-center gap-1 text-xs font-body font-500 text-[#0D3B2E] group-hover:text-[#C9A84C] transition-colors">
            Explore <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </div>
    </Link>
  );
}
