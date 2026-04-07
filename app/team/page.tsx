import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { Separator } from "@/components/ui/separator";
import { teamMembers } from "@/lib/data/team";

export const metadata: Metadata = {
  title: "Team",
  description:
    "The leadership, knowledge consultants, and operational advisors behind Lagos Carbon.",
};

export default function TeamPage() {
  const leadership = teamMembers.filter((m) => m.category === "Leadership");
  const knowledge = teamMembers.filter((m) => m.category === "Knowledge");
  const operational = teamMembers.filter((m) => m.category === "Operational");
  const market = teamMembers.filter((m) => m.category === "Market");

  return (
    <>
      <PageHero
        eyebrow="The Team"
        heading="Built by Practitioners."
        subheading="World-class expertise drawn from capital markets, climate policy, venture building, and environmental science — united by a single mission."
      />

      {/* Leadership */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]" aria-labelledby="leadership-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow="Leadership" heading="Executive Team" />
          <div className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {leadership.map((member) => (
              <div key={member.id} className="bg-white rounded-lg border border-[#D4C9B0] overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-[#0D3B2E] via-[#C9A84C] to-[#1B5E45]" />
                <div className="p-8">
                  <div className="w-16 h-16 rounded-full bg-[#0D3B2E] flex items-center justify-center mb-5">
                    <span className="font-heading text-[#C9A84C] font-600 text-xl">{member.initials}</span>
                  </div>
                  <div className="w-6 h-0.5 bg-[#C9A84C] mb-4" />
                  <h2 className="font-heading font-600 text-[1.25rem] text-[#0A1A12] mb-1">{member.name}</h2>
                  <p className="text-xs font-body font-600 text-[#C9A84C] uppercase tracking-widest mb-5">{member.title}</p>
                  <p className="text-sm font-body text-[#6B8F71] leading-relaxed mb-6">{member.bio}</p>
                  <div className="flex flex-wrap gap-2">
                    {member.credentials.map((c) => (
                      <span key={c} className="text-xs font-body px-2 py-1 bg-[#F7F3EC] text-[#0D3B2E] rounded-sm border border-[#D4C9B0]">{c}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator className="bg-[#D4C9B0]" />

      {/* Knowledge consultants */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-white" aria-labelledby="knowledge-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeader eyebrow="Advisory" heading="Knowledge-Based Consultants"
            subheading="Domain experts with decades of carbon market, climate science, and engineering experience." />
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
            {knowledge.map((member) => (
              <div key={member.id} className="bg-[#F7F3EC] rounded-lg border border-[#D4C9B0] p-6">
                <div className="w-12 h-12 rounded-full bg-[#1B5E45] flex items-center justify-center mb-4">
                  <span className="font-heading text-[#C9A84C] font-600">{member.initials}</span>
                </div>
                <h3 className="font-heading font-600 text-[1.05rem] text-[#0A1A12] mb-1">{member.name}</h3>
                <p className="text-xs font-body font-600 text-[#C9A84C] uppercase tracking-wide mb-3">{member.title}</p>
                <p className="text-sm font-body text-[#6B8F71] leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator className="bg-[#D4C9B0]" />

      {/* Operational + Market */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]" aria-labelledby="ops-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <SectionHeader eyebrow="Operations" heading="Operational Consultants" />
              <div className="mt-8 space-y-5">
                {operational.map((member) => (
                  <div key={member.id} className="bg-white rounded-lg border border-[#D4C9B0] p-6 flex gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#0D3B2E] flex items-center justify-center flex-shrink-0">
                      <span className="font-heading text-[#C9A84C] text-sm font-600">{member.initials}</span>
                    </div>
                    <div>
                      <h3 className="font-heading font-600 text-[1rem] text-[#0A1A12] mb-0.5">{member.name}</h3>
                      <p className="text-xs font-body text-[#C9A84C] uppercase tracking-wide mb-2">{member.title}</p>
                      <p className="text-xs font-body text-[#6B8F71] leading-relaxed">{member.bio}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <SectionHeader eyebrow="Markets" heading="Market-Based Consultant" />
              <div className="mt-8 space-y-5">
                {market.map((member) => (
                  <div key={member.id} className="bg-white rounded-lg border border-[#D4C9B0] p-6 flex gap-4">
                    <div className="w-11 h-11 rounded-full bg-[#0D3B2E] flex items-center justify-center flex-shrink-0">
                      <span className="font-heading text-[#C9A84C] text-sm font-600">{member.initials}</span>
                    </div>
                    <div>
                      <h3 className="font-heading font-600 text-[1rem] text-[#0A1A12] mb-0.5">{member.name}</h3>
                      <p className="text-xs font-body text-[#C9A84C] uppercase tracking-wide mb-2">{member.title}</p>
                      <p className="text-xs font-body text-[#6B8F71] leading-relaxed">{member.bio}</p>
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
