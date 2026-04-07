"use client";

import Link from "next/link";
import { ArrowRight, Leaf, BarChart3, Globe, Shield, Zap, Recycle } from "lucide-react";
import { motion, type Variants } from "framer-motion";
import { projects } from "@/lib/data/projects";
import { teamMembers } from "@/lib/data/team";
import { ProjectCard } from "@/components/ProjectCard";
import { StatBadge } from "@/components/StatBadge";
import { SectionHeader } from "@/components/SectionHeader";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

const whyNowItems = [
  {
    icon: Shield,
    title: "Regulatory Mandate",
    body: "LASEPA's enforcement mandate and Lagos Climate Action Plan create the compliance framework for a liquid environmental market.",
  },
  {
    icon: BarChart3,
    title: "Article 6 Alignment",
    body: "Credits issued in line with Article 6 of the Paris Agreement unlock access to global compliance and voluntary carbon markets.",
  },
  {
    icon: Globe,
    title: "First-Mover Advantage",
    body: "Africa's 1.4 billion people produce some of the lowest per-capita emissions globally — and the greatest upside for high-integrity credit generation.",
  },
];

const projectTypeIcons: Record<string, typeof Leaf> = {
  "Renewable Energy": Zap,
  Industrial: BarChart3,
  Household: Leaf,
  Transport: Globe,
  "Circular Economy": Recycle,
  Agriculture: Leaf,
};

const leadershipTeam = teamMembers.filter((m) => m.category === "Leadership");

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section
        className="mesh-dark relative min-h-screen flex flex-col justify-center overflow-hidden"
        aria-label="Hero"
      >
        {/* Subtle geometric accent */}
        <div
          className="absolute inset-0 pointer-events-none select-none"
          aria-hidden="true"
        >
          <svg
            className="absolute right-0 top-0 w-1/2 h-full opacity-5"
            viewBox="0 0 600 800"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon points="600,0 600,800 0,800" fill="#C9A84C" />
          </svg>
          <svg
            className="absolute left-0 bottom-0 w-64 h-64 opacity-5"
            viewBox="0 0 256 256"
            fill="none"
          >
            <polygon points="0,256 256,256 0,0" fill="#C9A84C" />
          </svg>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <motion.div
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          >
            <motion.span
              variants={fadeUp}
              custom={0}
              className="inline-block text-xs font-body font-600 uppercase tracking-widest text-[#C9A84C] mb-5"
            >
              Africa's First Environmental Market
            </motion.span>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="font-heading font-600 text-display text-white max-w-4xl mb-6"
            >
              Turning Lagos's Carbon{" "}
              <span className="italic text-[#C9A84C]">Challenge</span> into
              Africa's Biggest{" "}
              <span className="italic text-[#C9A84C]">Opportunity.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="text-lead font-body text-white/60 max-w-2xl mb-10 leading-relaxed"
            >
              Lagos Carbon operates a compliance-driven Environmental Market —
              issuing Article 6-aligned carbon credits that transform Lagos
              State's 40 million tonne CO₂ problem into high-impact,
              investable projects.
            </motion.p>

            <motion.div
              variants={fadeUp}
              custom={3}
              className="flex flex-wrap gap-4"
            >
              <Link
                href="/invest"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C9A84C] text-[#0A1A12] font-body font-600 text-sm rounded-sm hover:bg-[#E8C96A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1A12]"
              >
                Invest <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/30 text-white font-body font-500 text-sm rounded-sm hover:bg-white/10 hover:border-white/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              >
                List a Project
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2" aria-hidden="true">
          <div className="w-px h-16 bg-gradient-to-b from-transparent to-[#C9A84C]/60 mx-auto" />
        </div>
      </section>

      {/* ── Stat Bar ─────────────────────────────────────────────────── */}
      <section className="bg-[#0D3B2E]" aria-label="Key statistics">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <StatBadge value="40M" label="Tonnes CO₂/year — Lagos" light />
            <StatBadge value="$2M" label="Investment Target" light />
            <StatBadge value="5–6×" label="Target MOIC" light />
            <StatBadge value="Art. 6" label="Paris Agreement Aligned" light />
          </div>
        </div>
      </section>

      {/* ── What is Lagos Carbon ─────────────────────────────────────── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]" aria-labelledby="what-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader
                eyebrow="Our Mission"
                heading="What is Lagos Carbon?"
                subheading="A compliance-driven market infrastructure designed to mobilise capital, enforce environmental standards, and create a liquid carbon credit ecosystem in Africa's largest city."
              />
              <div className="mt-10 space-y-6">
                {[
                  {
                    label: "For Corporates",
                    text: "A clear regulatory framework to manage carbon compliance and access global markets.",
                  },
                  {
                    label: "For Investors",
                    text: "5–6× MOIC target with matched infrastructure investment from Delta Capita Environmental Markets.",
                  },
                  {
                    label: "For Lagos State",
                    text: "Revenue from carbon trading and the technology to meet Climate Action Plan targets.",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <div className="w-1 flex-shrink-0 bg-[#C9A84C] rounded-full mt-1" />
                    <div>
                      <span className="text-sm font-body font-600 text-[#0D3B2E] block mb-1">
                        {item.label}
                      </span>
                      <span className="text-sm font-body text-[#6B8F71] leading-relaxed">
                        {item.text}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Editorial callout card */}
            <div className="relative">
              <div className="bg-[#0D3B2E] rounded-lg p-10 text-white">
                <div className="w-8 h-0.5 bg-[#C9A84C] mb-6" />
                <blockquote className="font-heading font-600 text-h3 text-white leading-snug italic mb-6">
                  "Be part of Africa's first environmental market at scale, influencing policy,
                  finance, and innovation."
                </blockquote>
                <p className="text-sm font-body text-white/50">
                  — Lagos Carbon Investment Prospectus
                </p>
              </div>
              {/* Decorative corner */}
              <div
                className="absolute -bottom-4 -right-4 w-24 h-24 bg-[#C9A84C]/20 rounded-lg -z-10"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Projects ─────────────────────────────────────────── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-white" aria-labelledby="projects-heading">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-20">
            <SectionHeader
              eyebrow="The Portfolio"
              heading="Featured Projects"
              subheading="From solar rooftops to waste-to-energy — five sectors, one market."
            />
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-body font-500 text-[#0D3B2E] hover:text-[#C9A84C] transition-colors flex-shrink-0"
            >
              View all projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.slice(0, 6).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Now ───────────────────────────────────────────────────── */}
      <section
        className="section-pad px-4 sm:px-6 lg:px-8 mesh-green"
        aria-labelledby="why-now-heading"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="The Case"
            heading="Why Now?"
            subheading="A convergence of regulatory mandate, global capital, and proven technology creates a once-in-a-generation market window."
            light
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            {whyNowItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white/8 border border-white/10 rounded-lg p-8 backdrop-blur-sm"
                >
                  <div className="w-10 h-10 rounded-sm bg-[#C9A84C]/20 flex items-center justify-center mb-6">
                    <Icon className="h-5 w-5 text-[#C9A84C]" aria-hidden="true" />
                  </div>
                  <h3 className="font-heading font-600 text-h3 text-white mb-3">{item.title}</h3>
                  <p className="text-sm font-body text-white/60 leading-relaxed">{item.body}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Team Preview ───────────────────────────────────────────────── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]" aria-labelledby="team-heading">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-20">
            <SectionHeader
              eyebrow="The Team"
              heading="Built by Practitioners"
              subheading="World-class expertise in capital markets, climate policy, and venture building."
            />
            <Link
              href="/team"
              className="inline-flex items-center gap-2 text-sm font-body font-500 text-[#0D3B2E] hover:text-[#C9A84C] transition-colors flex-shrink-0"
            >
              Full team <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {leadershipTeam.map((member) => (
              <div
                key={member.id}
                className="bg-white rounded-lg border border-[#D4C9B0] p-8 card-lift"
              >
                <div className="w-14 h-14 rounded-full bg-[#0D3B2E] flex items-center justify-center mb-5">
                  <span className="font-heading text-[#C9A84C] font-600 text-lg">
                    {member.initials}
                  </span>
                </div>
                <div className="w-6 h-0.5 bg-[#C9A84C] mb-4" />
                <h3 className="font-heading font-600 text-[1.1rem] text-[#0A1A12] mb-1">
                  {member.name}
                </h3>
                <p className="text-xs font-body font-500 text-[#C9A84C] uppercase tracking-wide mb-3">
                  {member.title}
                </p>
                <p className="text-sm font-body text-[#6B8F71] leading-relaxed line-clamp-3">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ────────────────────────────────────────────────── */}
      <section
        className="bg-[#0A1A12] py-28 px-4 sm:px-6 lg:px-8"
        aria-label="Call to action"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-10 h-0.5 bg-[#C9A84C] mx-auto mb-6" />
          <h2 className="font-heading font-600 text-h2 text-white mb-4">
            Be Part of Africa's First Environmental Market
          </h2>
          <p className="text-lead font-body text-white/50 mb-10 max-w-xl mx-auto leading-relaxed">
            Join investors, project developers, and partners who are building
            the infrastructure for Lagos State's compliance carbon economy.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/invest"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#C9A84C] text-[#0A1A12] font-body font-600 text-sm rounded-sm hover:bg-[#E8C96A] transition-colors"
            >
              Invest Now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white font-body font-500 text-sm rounded-sm hover:bg-white/10 transition-colors"
            >
              Explore Projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
