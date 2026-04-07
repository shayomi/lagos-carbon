import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { milestones, kpis } from "@/lib/data/milestones";
import { CheckCircle, Clock, Circle } from "lucide-react";

export const metadata: Metadata = {
  title: "Roadmap",
  description:
    "Lagos Carbon Q2/Q3 2026 workplan — milestones, KPIs, and delivery unit structure.",
};

type MilestoneStatus = "Completed" | "In Progress" | "Upcoming";

const statusIcon: Record<MilestoneStatus, typeof CheckCircle> = {
  Completed: CheckCircle,
  "In Progress": Clock,
  Upcoming: Circle,
};

const statusColor: Record<MilestoneStatus, string> = {
  Completed: "text-[#2D7A5A]",
  "In Progress": "text-[#C9A84C]",
  Upcoming: "text-[#9EB5A3]",
};

const statusBg: Record<MilestoneStatus, string> = {
  Completed: "bg-[#2D7A5A]/10 border-[#2D7A5A]/20",
  "In Progress": "bg-[#C9A84C]/10 border-[#C9A84C]/30",
  Upcoming: "bg-white border-[#D4C9B0]",
};

export default function WorkplanPage() {
  return (
    <>
      <PageHero
        eyebrow="Roadmap"
        heading="Q2 / Q3 2026 Workplan"
        subheading="A 12-week sprint from contract signing to production registry — with a 24-project pipeline by 1 July 2026."
      />

      {/* KPI tracker */}
      <section
        className="bg-[#0D3B2E] py-14 px-4 sm:px-6 lg:px-8"
        aria-label="Key performance indicators"
      >
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-body font-600 uppercase tracking-widest text-[#C9A84C] mb-8">
            Target KPIs — Q2/Q3 2026
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {kpis.map((kpi) => (
              <div
                key={kpi.id}
                className="bg-white/8 border border-white/10 rounded-lg p-5"
              >
                <div className="font-heading font-600 text-[1.5rem] text-[#C9A84C] leading-none mb-2">
                  {kpi.target}
                </div>
                <div className="text-xs font-body text-white/60 leading-snug mb-3">
                  {kpi.label}
                </div>
                <div className="text-[10px] font-body text-white/30 uppercase tracking-wide">
                  {kpi.deadline}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestone timeline */}
      <section
        className="section-pad px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]"
        aria-label="Milestone timeline"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Timeline"
            heading="Week-by-Week Milestones"
            subheading="Denominator delivery phases aligned with internal activities and payment triggers."
          />

          <div className="mt-20 relative">
            {/* Vertical spine */}
            <div
              className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-[#C9A84C] via-[#1B5E45] to-transparent hidden md:block"
              aria-hidden="true"
            />

            <div className="space-y-6">
              {milestones.map((m) => {
                const status = m.status as MilestoneStatus;
                const Icon = statusIcon[status];
                return (
                  <div key={m.id} className="flex gap-6 items-start">
                    {/* Node */}
                    <div
                      className={`hidden md:flex w-10 h-10 rounded-full border-2 items-center justify-center flex-shrink-0 z-10 bg-[#F7F3EC] ${statusColor[status]} border-current`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>

                    {/* Card */}
                    <div
                      className={`flex-1 rounded-lg border p-6 ${statusBg[status]}`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
                        <div>
                          <span className="text-xs font-body font-600 text-[#9EB5A3] uppercase tracking-widest block mb-1">
                            {m.period} · {m.week}
                          </span>
                          <h3 className="font-heading font-600 text-[1.15rem] text-[#0A1A12] leading-snug">
                            {m.title}
                          </h3>
                          <p className="text-xs font-body text-[#6B8F71] mt-1">{m.phase}</p>
                        </div>
                        <div className={`flex items-center gap-1.5 ${statusColor[status]}`}>
                          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span className="text-xs font-body font-600">{m.status}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div>
                          <p className="text-[10px] font-body font-600 uppercase tracking-widest text-[#9EB5A3] mb-3">
                            Activities
                          </p>
                          <ul className="space-y-1.5">
                            {m.activities.map((a) => (
                              <li
                                key={a}
                                className="flex items-start gap-2 text-xs font-body text-[#6B8F71]"
                              >
                                <div className="w-1 h-1 rounded-full bg-[#C9A84C] mt-1.5 flex-shrink-0" />
                                {a}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <p className="text-[10px] font-body font-600 uppercase tracking-widest text-[#9EB5A3] mb-3">
                            Deliverable
                          </p>
                          <p className="text-xs font-body text-[#0A1A12] leading-relaxed">
                            {m.deliverable}
                          </p>
                        </div>

                        <div>
                          <p className="text-[10px] font-body font-600 uppercase tracking-widest text-[#9EB5A3] mb-3">
                            Success KPI
                          </p>
                          <p className="text-xs font-body text-[#0A1A12] leading-relaxed mb-3">
                            {m.kpi}
                          </p>
                          {m.payment && (
                            <span className="inline-block text-xs font-body font-600 px-2.5 py-1 bg-[#C9A84C]/20 text-[#9B7120] rounded-sm border border-[#C9A84C]/30">
                              {m.payment}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Priority deliverables */}
      <section
        className="section-pad px-4 sm:px-6 lg:px-8 bg-white"
        aria-label="Priority deliverables"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Deliverables"
            heading="Four Priority Objectives"
            subheading="Everything the Q2/Q3 plan is designed to achieve."
          />
          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                num: "01",
                title: "Onboard Denominator",
                desc: "Full Denominator onboarding: Discovery → Data Mapping → Integration → Pilot → Validation → GoLive. Success metric: Live Lagos Hub and Registry by May 2026.",
              },
              {
                num: "02",
                title: "Secure & Launch Pilots",
                desc: "Bank ATM-lobby solar pilots (Polaris Bank, Sterling Bank) and ≥3 rooftop solar projects for schools and hospitals from the Commissioner for Energy.",
              },
              {
                num: "03",
                title: "Scale onto the Platform",
                desc: "Convert validated pilots into repeatable deployments. Onboarding playbook, SOPs, partner enablement materials, and a 24-project Q3 pipeline.",
              },
              {
                num: "04",
                title: "Digitise New Methodologies",
                desc: "Digitise Nigeria Genset and Waste-to-Energy methodologies using Denominator/DCEM technology. Fully operational methodologies with new clients onboarded.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="bg-[#F7F3EC] rounded-lg border border-[#D4C9B0] p-8 relative overflow-hidden"
              >
                <span
                  className="absolute top-4 right-6 font-heading text-[#EDE7D9] text-7xl font-700 leading-none select-none"
                  aria-hidden="true"
                >
                  {item.num}
                </span>
                <div className="w-6 h-0.5 bg-[#C9A84C] mb-4" />
                <h3 className="font-heading font-600 text-h3 text-[#0A1A12] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm font-body text-[#6B8F71] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Unit */}
      <section
        className="section-pad px-4 sm:px-6 lg:px-8 bg-[#0A1A12]"
        aria-label="Delivery unit structure"
      >
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Governance"
            heading="The Delivery Unit"
            subheading="A converted Steering Committee driving procurement acceleration, policy closure, and buyer mobilisation."
            light
          />
          <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Workshops */}
            <div>
              <p className="text-xs font-body font-600 uppercase tracking-widest text-[#6B8F71] mb-6">
                Capacity Building Workshops
              </p>
              <div className="space-y-4">
                {[
                  {
                    label: "Workshop #1 — May 2026",
                    desc: "Registry operations, verification basics, data QA, and audit trail use.",
                  },
                  {
                    label: "Workshop #2 — June 2026",
                    desc: "Policy/regulatory closing roadmap, procurement acceleration tactics, stakeholder engagement.",
                  },
                  {
                    label: "Workshop #3 — July 2026",
                    desc: "Surface new projects for Denominator. Q3 pipeline sign-off.",
                  },
                ].map((w) => (
                  <div
                    key={w.label}
                    className="bg-white/5 border border-white/10 rounded-lg p-5"
                  >
                    <p className="text-sm font-body font-600 text-[#C9A84C] mb-1">{w.label}</p>
                    <p className="text-xs font-body text-white/40 leading-relaxed">{w.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Lean team */}
            <div>
              <p className="text-xs font-body font-600 uppercase tracking-widest text-[#6B8F71] mb-6">
                Lean Internal Team
              </p>
              <div className="space-y-4">
                {[
                  {
                    role: "Project Lead",
                    resp: "Overall delivery, stakeholder escalation, budget signoff",
                  },
                  {
                    role: "Technical Lead",
                    resp: "Denominator liaison, data mapping, QA acceptance",
                  },
                  {
                    role: "Field Ops Lead",
                    resp: "Site surveys, connectors, vendor coordination, logger deployment",
                  },
                  {
                    role: "Partnerships Lead",
                    resp: "Bank engagement, Commissioner for Energy, Early Adopter Agreements, buyer outreach",
                  },
                  {
                    role: "Finance / Admin",
                    resp: "Payment draws, vendor invoices, reconciliation",
                  },
                  {
                    role: "Communications Lead",
                    resp: "GTM materials, sellsheet, buyer packs (part-time)",
                  },
                ].map((r) => (
                  <div key={r.role} className="flex gap-4 items-start">
                    <div className="w-1 flex-shrink-0 h-full bg-[#C9A84C]/30 rounded-full mt-1.5" />
                    <div>
                      <span className="text-sm font-body font-600 text-white block">
                        {r.role}
                      </span>
                      <span className="text-xs font-body text-white/40 leading-relaxed">
                        {r.resp}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
