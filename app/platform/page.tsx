import type { Metadata } from "next";
import { CheckCircle, Database, Cpu, BarChart3, ArrowRight } from "lucide-react";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { Separator } from "@/components/ui/separator";

export const metadata: Metadata = {
  title: "Platform",
  description:
    "How Denominator's KANA platform powers Lagos Carbon's MRV, certification, and registry infrastructure.",
};

const kanaModules = [
  {
    icon: Cpu,
    name: "KANA HUB",
    tagline: "Workflow Intelligence",
    description:
      "A configuration language (NatureScript™) for implementing complex workflows supporting all types of Natural Capital across different methodologies. Over 50% of UK environmental projects are currently managed using KANA Hub.",
    features: [
      "NatureScript™ workflow configuration",
      "AI agent automation",
      "Multi-methodology support",
      "Anomaly detection & QA",
      "ISO 14064/67 compliance validation",
    ],
  },
  {
    icon: BarChart3,
    name: "KANA SEED",
    tagline: "Portfolio Management",
    description:
      "Natural capital portfolio management, project assessment framework, valuation model, advanced portfolio management, and investment accounting — connecting project data to financial value.",
    features: [
      "Project assessment framework",
      "Valuation & financial modelling",
      "Advanced portfolio management",
      "Investment accounting",
      "Multi-asset dashboard",
    ],
  },
  {
    icon: Database,
    name: "KANA REGISTRY",
    tagline: "Digital Registry & Certification",
    description:
      "Fully digital, secure, and transparent. Covers onboarding, KYC, issuance management, reporting & analytics, buffer management, and transaction management. Aligned with CORSIA and ICVCM.",
    features: [
      "CORSIA & ICVCM aligned",
      "KYC & onboarding management",
      "Automated credit issuance",
      "Audit trail & reporting",
      "Evident API integration",
    ],
  },
];

const onboardingSteps = [
  {
    step: "01",
    title: "Discovery",
    desc: "Scope registry requirements, define pilot project list, and align on data architecture.",
  },
  {
    step: "02",
    title: "Data Mapping",
    desc: "Design project schema, PDD fields, unique ID rules, API spec for inverter/IoT vendors.",
  },
  {
    step: "03",
    title: "MVP Build",
    desc: "Deliver registry, ID generator, registration form, PDD storage, and admin UI.",
  },
  {
    step: "04",
    title: "Integration",
    desc: "Implement data ingestion from inverter vendors; test live data feed with pilot sites.",
  },
  {
    step: "05",
    title: "Pilot Onboarding",
    desc: "Register first cohort of 6–8 projects; upload digitised PDDs; connect data feeds.",
  },
  {
    step: "06",
    title: "Validation",
    desc: "Data completeness checks, audit trail exports, unique ID issuance, role testing.",
  },
  {
    step: "07",
    title: "GoLive",
    desc: "Deploy production registry with user roles, exportable audit trail, and admin controls.",
  },
];

export default function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology"
        heading="The Platform That Powers Lagos Carbon"
        subheading="Denominator's KANA infrastructure provides the MRV, certification, and registry backbone — giving every credit a verifiable, transparent chain of custody."
      />

      {/* Denominator overview */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]" aria-labelledby="denominator-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeader
                eyebrow="Our Technology Partner"
                heading="Denominator — AI-Driven MRV"
                subheading="The MRV platform that automates certification, validates data integrity, and issues credits with full audit trail — all in one integrated system."
              />
              <div className="mt-8 space-y-4">
                {[
                  "AI agent technology for automated certification",
                  "Real-time data ingestion from IoT & inverter devices",
                  "Machine learning anomaly detection",
                  "ISO 14064/67, Verra, CDM methodology support",
                  "Blockchain integration (Hedera) for hashed proof of issuance",
                  "Oracle Cloud infrastructure for data security",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm font-body text-[#6B8F71]">
                    <CheckCircle className="h-4 w-4 text-[#2D7A5A] flex-shrink-0" aria-hidden="true" />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Article 6 callout */}
            <div className="bg-[#0D3B2E] rounded-lg p-10">
              <span className="text-xs font-body font-600 uppercase tracking-widest text-[#C9A84C] block mb-4">
                Compliance Standard
              </span>
              <div className="w-8 h-0.5 bg-[#C9A84C] mb-6" />
              <h3 className="font-heading font-600 text-h3 text-white mb-4">
                Article 6 of the Paris Agreement
              </h3>
              <p className="text-sm font-body text-white/60 leading-relaxed mb-6">
                Lagos Carbon issues credits in line with Article 6 — the cooperative approaches
                framework of the Paris Agreement. Credits are internationally recognised, enabling
                Lagos-generated offsets to be traded with global compliance buyers and sovereign
                purchasers.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "CORSIA Aligned", sub: "Aviation standard" },
                  { label: "ICVCM Standard", sub: "High integrity" },
                  { label: "ISO 14064/67", sub: "Verification" },
                  { label: "Verra & CDM", sub: "Methodologies" },
                ].map((item) => (
                  <div key={item.label} className="bg-white/8 rounded-sm p-3">
                    <div className="text-sm font-body font-600 text-[#C9A84C]">{item.label}</div>
                    <div className="text-xs font-body text-white/40">{item.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator className="bg-[#D4C9B0]" />

      {/* KANA modules */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-white" aria-labelledby="kana-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="The KANA Suite"
            heading="Three Integrated Modules"
            subheading="KANA Hub, Seed, and Registry work together to form a complete environmental market infrastructure."
          />

          <div className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {kanaModules.map((module, i) => {
              const Icon = module.icon;
              return (
                <div
                  key={module.name}
                  className="relative rounded-lg border border-[#D4C9B0] p-8 bg-[#F7F3EC]"
                >
                  {/* Step number */}
                  <span className="absolute top-6 right-6 font-heading text-[#EDE7D9] text-6xl font-700 leading-none select-none" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="w-10 h-10 rounded-sm bg-[#0D3B2E] flex items-center justify-center mb-5">
                    <Icon className="h-5 w-5 text-[#C9A84C]" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-body font-600 uppercase tracking-widest text-[#C9A84C] block mb-2">
                    {module.tagline}
                  </span>
                  <h3 className="font-heading font-600 text-h3 text-[#0A1A12] mb-3">{module.name}</h3>
                  <p className="text-sm font-body text-[#6B8F71] leading-relaxed mb-6">
                    {module.description}
                  </p>
                  <ul className="space-y-2">
                    {module.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-xs font-body text-[#6B8F71]">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Onboarding timeline */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]" aria-labelledby="timeline-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Implementation"
            heading="Onboarding Timeline"
            subheading="A structured 12-week sprint from discovery to production registry."
          />

          <div className="mt-20 relative">
            {/* Vertical line */}
            <div
              className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#C9A84C] via-[#1B5E45] to-transparent"
              aria-hidden="true"
            />
            <div className="space-y-8">
              {onboardingSteps.map((step, i) => (
                <div key={step.step} className="flex gap-8 items-start">
                  <div className="w-12 h-12 rounded-full bg-white border-2 border-[#C9A84C] flex items-center justify-center flex-shrink-0 z-10">
                    <span className="font-heading font-600 text-sm text-[#0D3B2E]">{step.step}</span>
                  </div>
                  <div className="bg-white rounded-lg border border-[#D4C9B0] p-6 flex-1">
                    <h3 className="font-heading font-600 text-[1.1rem] text-[#0A1A12] mb-2">{step.title}</h3>
                    <p className="text-sm font-body text-[#6B8F71] leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 bg-[#0D3B2E]" aria-label="Platform CTA">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-heading font-600 text-h3 text-white mb-2">
              Ready to onboard a project?
            </h2>
            <p className="text-sm font-body text-white/50">
              Talk to us about listing your project on the Lagos Carbon registry.
            </p>
          </div>
          <Link
            href="/invest"
            className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3.5 bg-[#C9A84C] text-[#0A1A12] font-body font-600 text-sm rounded-sm hover:bg-[#E8C96A] transition-colors"
          >
            Get in Touch <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
