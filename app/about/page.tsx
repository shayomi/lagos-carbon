import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { Separator } from "@/components/ui/separator";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Lagos Carbon's mission, corporate structure, and phase-by-phase expansion plan for Africa's first Environmental Market.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        heading="Africa's First Environmental Market — Built in Lagos."
        subheading="A compliance-driven market infrastructure co-developed with LASEPA, designed to scale from Lagos to Nigeria to the continent."
      />

      {/* Mission & Vision */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]" aria-labelledby="mission-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionHeader
                eyebrow="Mission"
                heading="Why Lagos Carbon Exists"
                subheading="Lagos emits 40 million tonnes of CO₂ every year — growing at 7% annually. Without a market mechanism, that trajectory won't change. Lagos Carbon provides the infrastructure to change it."
              />
              <p className="mt-6 text-sm font-body text-[#6B8F71] leading-relaxed">
                By establishing a compliance market supported by LASEPA's enforcement mandate and the
                technology expertise of Delta Capita Environmental Markets and Denominator, Lagos Carbon
                creates a liquid, transparent, and internationally recognised environmental market —
                issuing Article 6-aligned credits that connect Lagos's projects to global capital.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  title: "For Corporates",
                  text: "Regulatory frameworks and market infrastructure to manage carbon compliance and participate in trading.",
                },
                {
                  title: "For Lagos State",
                  text: "Technology and policy expertise to meet Climate Action Plan targets and unlock revenue from environmental markets.",
                },
                {
                  title: "For Global Investors",
                  text: "5–6× MOIC with matched infrastructure from DCEM and access to Africa's highest-impact, lowest-cost credits.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white rounded-lg border border-[#D4C9B0] p-6"
                >
                  <div className="w-6 h-0.5 bg-[#C9A84C] mb-3" />
                  <h3 className="font-heading font-600 text-[1rem] text-[#0A1A12] mb-2">{item.title}</h3>
                  <p className="text-sm font-body text-[#6B8F71] leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Separator className="bg-[#D4C9B0]" />

      {/* Corporate Structure — Hub & Spoke */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-white" aria-labelledby="structure-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Structure"
            heading="Hub and Spoke Corporate Model"
            subheading="Lagos Carbon operates a hub and spoke approach — a central compliance market connecting to project developers, verifiers, buyers, and state regulators."
          />

          {/* SVG Hub-Spoke Diagram */}
          <div className="mt-20 flex justify-center" aria-label="Hub and spoke corporate structure diagram">
            <svg
              viewBox="0 0 700 440"
              className="w-full max-w-2xl"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-describedby="hub-diagram-desc"
            >
              <title>Hub and spoke diagram</title>
              <desc id="hub-diagram-desc">
                Lagos Carbon at the centre, connected to LASEPA, Project Developers, Global Buyers,
                Denominator MRV, Delta Capita DCEM, and State Registry.
              </desc>

              {/* Spokes */}
              {[
                [350, 220, 350, 60],
                [350, 220, 620, 160],
                [350, 220, 620, 340],
                [350, 220, 350, 400],
                [350, 220, 80, 340],
                [350, 220, 80, 160],
              ].map(([x1, y1, x2, y2], i) => (
                <line
                  key={i}
                  x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke="#D4C9B0"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              ))}

              {/* Hub */}
              <circle cx="350" cy="220" r="72" fill="#0D3B2E" />
              <text x="350" y="212" textAnchor="middle" fill="#F7F3EC" fontSize="13" fontFamily="Georgia, serif" fontWeight="600">Lagos</text>
              <text x="350" y="230" textAnchor="middle" fill="#C9A84C" fontSize="13" fontFamily="Georgia, serif" fontWeight="600">Carbon</text>
              <text x="350" y="248" textAnchor="middle" fill="#F7F3EC" fontSize="9" fontFamily="sans-serif">Hub &amp; Registry</text>

              {/* Spoke nodes */}
              {[
                { cx: 350, cy: 60, label: "LASEPA", sub: "Regulator" },
                { cx: 620, cy: 160, label: "Project", sub: "Developers" },
                { cx: 620, cy: 340, label: "Global", sub: "Buyers" },
                { cx: 350, cy: 400, label: "State", sub: "Registry" },
                { cx: 80, cy: 340, label: "Denominator", sub: "MRV" },
                { cx: 80, cy: 160, label: "Delta Capita", sub: "DCEM" },
              ].map(({ cx, cy, label, sub }) => (
                <g key={label}>
                  <circle cx={cx} cy={cy} r="44" fill="white" stroke="#D4C9B0" strokeWidth="1.5" />
                  <text x={cx} y={cy - 5} textAnchor="middle" fill="#0A1A12" fontSize="11" fontFamily="Georgia, serif" fontWeight="600">{label}</text>
                  <text x={cx} y={cy + 12} textAnchor="middle" fill="#6B8F71" fontSize="9" fontFamily="sans-serif">{sub}</text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </section>

      <Separator className="bg-[#D4C9B0]" />

      {/* Phase Expansion */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]" aria-labelledby="phases-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Growth Strategy"
            heading="Phase 1 → 2: Lagos to Nigeria to Africa"
          />

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Phase 1 */}
            <div className="bg-[#0D3B2E] rounded-lg p-8 text-white">
              <span className="inline-block text-xs font-body font-600 uppercase tracking-widest text-[#C9A84C] mb-4">
                Phase 1
              </span>
              <div className="w-8 h-0.5 bg-[#C9A84C] mb-5" />
              <h3 className="font-heading font-600 text-h3 text-white mb-4">
                Lagos Environmental Market
              </h3>
              <p className="text-sm font-body text-white/60 leading-relaxed mb-6">
                Launch and operate a compliance Environmental Market in Lagos State — the foundational
                market with LASEPA enforcement powers, a digital registry, and Article 6 credit issuance
                across five project types.
              </p>
              <ul className="space-y-2">
                {[
                  "LASEPA enforcement mandate",
                  "Article 6-aligned credit registry",
                  "5 project methodologies",
                  "MVP production registry: May 2026",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-body text-white/70">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Phase 2 */}
            <div className="bg-white rounded-lg border border-[#D4C9B0] p-8">
              <span className="inline-block text-xs font-body font-600 uppercase tracking-widest text-[#C9A84C] mb-4">
                Phase 2
              </span>
              <div className="w-8 h-0.5 bg-[#C9A84C] mb-5" />
              <h3 className="font-heading font-600 text-h3 text-[#0A1A12] mb-4">
                National & Federal Expansion
              </h3>
              <p className="text-sm font-body text-[#6B8F71] leading-relaxed mb-6">
                Replicate Lagos Carbon in other Nigerian states and link Hub, Registry, and Settlement
                platforms to create domestic market interoperability. An Article 6 alignment mechanism
                at the federal level supports Nigeria's Nationally Determined Contributions (NDCs).
              </p>
              <ul className="space-y-2">
                {[
                  "Pan-Nigeria state market replication",
                  "Federal NDC alignment mechanism",
                  "Inter-state registry linkage",
                  "Pan-African deployment network",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm font-body text-[#6B8F71]">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#C9A84C] flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* LASEPA Partnership */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#0A1A12]" aria-labelledby="lasepa-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader
                eyebrow="Regulatory Partner"
                heading="LASEPA Partnership"
                subheading="The Lagos State Environmental Protection Agency — established in 1996 — provides the enforcement mandate that makes Lagos Carbon a compliance market, not just a voluntary scheme."
                light
              />
              <p className="mt-6 text-sm font-body text-white/50 leading-relaxed">
                LASEPA operates through nine departments and four zonal offices, working under
                national, state, and local government laws as well as international environmental
                treaties. Its enforcement powers give Lagos Carbon credits the regulatory backing
                that global compliance buyers require.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { value: "1996", label: "LASEPA established" },
                { value: "9", label: "Departments" },
                { value: "4", label: "Zonal Offices" },
                { value: "Art. 6", label: "Compliant credits" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-[#1B5E45]/20 border border-[#1B5E45]/30 rounded-lg p-6"
                >
                  <div className="font-heading font-600 text-h3 text-[#C9A84C] mb-1">{stat.value}</div>
                  <div className="text-xs font-body text-white/40 uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]" aria-label="About CTA">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="font-heading font-600 text-h3 text-[#0A1A12] max-w-xl">
            Ready to learn more about our investment opportunity?
          </p>
          <Link
            href="/invest"
            className="flex-shrink-0 inline-flex items-center gap-2 px-6 py-3.5 bg-[#0D3B2E] text-white font-body font-600 text-sm rounded-sm hover:bg-[#1B5E45] transition-colors"
          >
            Investment Case <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
