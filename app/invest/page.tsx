"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeader } from "@/components/SectionHeader";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  organisation: z.string().min(2, "Organisation required"),
  email: z.string().email("Please enter a valid email address"),
  investmentRange: z.string().min(1, "Please select a range"),
  message: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const investmentHighlights = [
  { label: "Investment Amount", value: "$2 million" },
  { label: "Investment Duration", value: "5 years" },
  { label: "Target Returns (MOIC)", value: "5–6×" },
  { label: "Investment Type", value: "Equity stake in Lagos Carbon" },
  { label: "Structure", value: "Side-by-side with State Government" },
  { label: "Exit Options", value: "Multiple, includes Lagos IPO" },
];

const useOfProceeds = [
  { label: "Legal Incorporation & Regulatory Compliance", pct: 20 },
  { label: "Key Personnel & Capacity Building", pct: 25 },
  { label: "ETS & Natural Capital Market Design", pct: 30 },
  { label: "Project Onboarding & Activation", pct: 15 },
  { label: "Operations, Governance & Revenue Activities", pct: 10 },
];

const fundingPhases = [
  {
    phase: "Phase 1",
    title: "SAFE Investment",
    timeline: "Oct–Nov 2025",
    amount: "$250,000 SAFE",
    description:
      "Initial working capital injection into Denominator as a SAFE note. Funds the MVP build for the COP-ready demonstration environment.",
    color: "bg-[#0D3B2E]",
    textColor: "text-white",
  },
  {
    phase: "Phase 2",
    title: "Cost Recovery",
    timeline: "Year 1 (2026)",
    amount: "$175K–$260K",
    description:
      "First revenues from Lagos Carbon projects recover MVP build costs. Lagos Carbon has reduced cashflow pressure prior to revenue generation.",
    color: "bg-[#1B5E45]",
    textColor: "text-white",
  },
  {
    phase: "Phase 3",
    title: "Revenue Share",
    timeline: "Year 1–8",
    amount: "5% of Revenues",
    description:
      "After cost recovery, Denominator receives 5% of Lagos Carbon revenues. Long-term alignment between platform growth and technical investment.",
    color: "bg-[#C9A84C]",
    textColor: "text-[#0A1A12]",
  },
];

export default function InvestPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  function onSubmit(_data: FormValues) {
    setSubmitted(true);
    toast.success("Thank you — we'll be in touch shortly.", {
      description: "Your expression of interest has been received.",
    });
  }

  return (
    <>
      <PageHero
        eyebrow="Investment Opportunity"
        heading="Invest in Africa's First Environmental Market"
        subheading="$2 million. 5–6× MOIC. Matched by £2 million from Delta Capita Environmental Markets. A first-mover stake in the continent's most ambitious carbon market."
      />

      {/* Highlights table */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]" aria-labelledby="highlights-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Investment Highlights"
            heading="The Numbers"
            subheading="A compelling risk/return profile backed by proven infrastructure, regulatory mandate, and matched institutional capital."
          />

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-4">
            {investmentHighlights.map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-lg border border-[#D4C9B0] p-6 flex items-start justify-between gap-4"
              >
                <span className="text-sm font-body text-[#6B8F71]">{item.label}</span>
                <span className="font-heading font-600 text-[1.1rem] text-[#0D3B2E] text-right flex-shrink-0">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use of proceeds */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-white" aria-labelledby="proceeds-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Use of Proceeds"
            heading="How the $2M is Deployed"
          />

          <div className="mt-20 space-y-4">
            {useOfProceeds.map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-body text-[#0A1A12]">{item.label}</span>
                  <span className="text-sm font-body font-600 text-[#0D3B2E]">{item.pct}%</span>
                </div>
                <div
                  className="h-2 bg-[#EDE7D9] rounded-full overflow-hidden"
                  role="progressbar"
                  aria-valuenow={item.pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${item.label}: ${item.pct}%`}
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#0D3B2E] to-[#C9A84C] rounded-full transition-all duration-700"
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Separator className="bg-[#D4C9B0]" />

      {/* 3-phase funding */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]" aria-labelledby="phases-heading">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            eyebrow="Funding Model"
            heading="3-Phase Funding Structure"
            subheading="A flexible, revenue-aligned model that reduces cashflow pressure while ensuring full cost recovery and long-term alignment."
          />

          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
            {fundingPhases.map((phase) => (
              <div
                key={phase.phase}
                className={`${phase.color} rounded-lg p-8`}
              >
                <span className={`text-xs font-body font-600 uppercase tracking-widest ${phase.textColor} opacity-60 block mb-3`}>
                  {phase.phase}
                </span>
                <div className={`w-6 h-0.5 ${phase.textColor === "text-white" ? "bg-[#C9A84C]" : "bg-[#0D3B2E]"} mb-4`} />
                <h3 className={`font-heading font-600 text-h3 ${phase.textColor} mb-1`}>
                  {phase.title}
                </h3>
                <p className={`text-xs font-body ${phase.textColor} opacity-50 mb-3`}>
                  {phase.timeline}
                </p>
                <p className={`font-heading font-600 text-[1.5rem] ${phase.textColor} mb-4 leading-none`}>
                  {phase.amount}
                </p>
                <p className={`text-sm font-body ${phase.textColor} opacity-60 leading-relaxed`}>
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delta Capita */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#0A1A12]" aria-labelledby="dcem-heading">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <SectionHeader
              eyebrow="Strategic Backing"
              heading="What Delta Capita Environmental Markets Brings"
              subheading="£2 million in implementation funding and the full technology stack — so your investment is immediately levered by an institutional partner."
              light
            />
            <ul className="space-y-4">
              {[
                "All underlying Environmental Market technology & infrastructure",
                "UK and Philippines experience and know-how",
                "Digital link to buy-side nations and global buyers",
                "End-to-end operational and human capital support",
                "Capacity-building via training & local skills transfer",
                "Up to £2 million in implementation funding",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm font-body text-white/70">
                  <CheckCircle className="h-4 w-4 text-[#C9A84C] flex-shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Interest form */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 bg-[#F7F3EC]" aria-labelledby="form-heading">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            eyebrow="Express Interest"
            heading="Start the Conversation"
            subheading="Complete the form and our team will reach out within 48 hours."
          />

          <div className="mt-10 bg-white rounded-lg border border-[#D4C9B0] p-8">
            {submitted ? (
              <div className="text-center py-10">
                <CheckCircle className="h-14 w-14 text-[#2D7A5A] mx-auto mb-4" aria-hidden="true" />
                <h3 className="font-heading font-600 text-h3 text-[#0A1A12] mb-3">
                  Expression of Interest Received
                </h3>
                <p className="text-sm font-body text-[#6B8F71]">
                  Thank you. The Lagos Carbon team will be in touch within 48 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
                aria-label="Express investment interest"
                noValidate
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-body font-600 text-[#0A1A12] uppercase tracking-wide">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      {...register("name")}
                      placeholder="Ibukun Adebayo"
                      className="bg-[#F7F3EC] border-[#D4C9B0] text-[#0A1A12] placeholder:text-[#9EB5A3] focus:border-[#C9A84C] focus:ring-[#C9A84C]"
                      aria-describedby={errors.name ? "name-error" : undefined}
                      aria-invalid={!!errors.name}
                    />
                    {errors.name && (
                      <p id="name-error" className="text-xs text-[#B85C38] font-body" role="alert">
                        {errors.name.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="organisation" className="text-xs font-body font-600 text-[#0A1A12] uppercase tracking-wide">
                      Organisation *
                    </label>
                    <Input
                      id="organisation"
                      {...register("organisation")}
                      placeholder="Your firm or institution"
                      className="bg-[#F7F3EC] border-[#D4C9B0] text-[#0A1A12] placeholder:text-[#9EB5A3] focus:border-[#C9A84C]"
                      aria-describedby={errors.organisation ? "org-error" : undefined}
                      aria-invalid={!!errors.organisation}
                    />
                    {errors.organisation && (
                      <p id="org-error" className="text-xs text-[#B85C38] font-body" role="alert">
                        {errors.organisation.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-body font-600 text-[#0A1A12] uppercase tracking-wide">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="you@example.com"
                    className="bg-[#F7F3EC] border-[#D4C9B0] text-[#0A1A12] placeholder:text-[#9EB5A3] focus:border-[#C9A84C]"
                    aria-describedby={errors.email ? "email-error" : undefined}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <p id="email-error" className="text-xs text-[#B85C38] font-body" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="investmentRange" className="text-xs font-body font-600 text-[#0A1A12] uppercase tracking-wide">
                    Investment Size Range *
                  </label>
                  <Select onValueChange={(v: string | null) => setValue("investmentRange", v ?? "")}>
                    <SelectTrigger
                      id="investmentRange"
                      className="bg-[#F7F3EC] border-[#D4C9B0] text-[#0A1A12]"
                      aria-describedby={errors.investmentRange ? "range-error" : undefined}
                      aria-invalid={!!errors.investmentRange}
                    >
                      <SelectValue placeholder="Select a range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-100k">Under $100,000</SelectItem>
                      <SelectItem value="100k-500k">$100,000 – $500,000</SelectItem>
                      <SelectItem value="500k-1m">$500,000 – $1,000,000</SelectItem>
                      <SelectItem value="1m-2m">$1,000,000 – $2,000,000</SelectItem>
                      <SelectItem value="over-2m">Over $2,000,000</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.investmentRange && (
                    <p id="range-error" className="text-xs text-[#B85C38] font-body" role="alert">
                      {errors.investmentRange.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-body font-600 text-[#0A1A12] uppercase tracking-wide">
                    Message (optional)
                  </label>
                  <Textarea
                    id="message"
                    {...register("message")}
                    placeholder="Tell us about your investment focus or any specific questions..."
                    rows={4}
                    className="bg-[#F7F3EC] border-[#D4C9B0] text-[#0A1A12] placeholder:text-[#9EB5A3] focus:border-[#C9A84C] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#0D3B2E] text-white font-body font-600 text-sm rounded-sm hover:bg-[#1B5E45] transition-colors disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2"
                >
                  {isSubmitting ? "Sending..." : "Submit Expression of Interest"}
                  {!isSubmitting && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
