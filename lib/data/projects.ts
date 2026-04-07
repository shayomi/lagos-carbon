export type ProjectStatus = "Pilot" | "Active" | "Pipeline";
export type ProjectType =
  | "Renewable Energy"
  | "Industrial"
  | "Household"
  | "Transport"
  | "Circular Economy"
  | "Agriculture";

export interface Project {
  slug: string;
  name: string;
  shortName: string;
  type: ProjectType;
  partner: string;
  description: string;
  rationale: string;
  mrvApproach: string;
  methodology: string;
  status: ProjectStatus;
  expectedCredits: string;
  location: string;
  highlight: string;
}

export const projects: Project[] = [
  {
    slug: "shield-solar-rooftop",
    name: "Solar Rooftop — SHIELD Hospitals",
    shortName: "SHIELD Solar",
    type: "Renewable Energy",
    partner: "SHIELD Hospitals",
    description:
      "Providing public hospitals access to reliable, affordable, and clean solar energy through a blended finance model — already operating in Kenya and expanding to Nigeria.",
    rationale:
      "Demonstrates Evident API integration and automated EAC issuance. Real-time MRV from metering devices aligns with digital data pipelines for immediate credit issuance.",
    mrvApproach:
      "Real-time data ingestion from inverter and metering devices. Automated baseline vs. monitored data comparison with anomaly detection. ISO 14064 compliance validation.",
    methodology: "I-REC(E) — International Renewable Energy Certificates",
    status: "Pilot",
    expectedCredits: "2,000–5,000 I-RECs/year",
    location: "Lagos State, Nigeria",
    highlight: "First hospital-grade solar MRV in West Africa",
  },
  {
    slug: "olusosun-waste-to-energy",
    name: "Waste-to-Energy — Olusosun Landfill",
    shortName: "Olusosun WtE",
    type: "Industrial",
    partner: "LASEPA",
    description:
      "Large-scale methane avoidance and emissions quantification at Olusosun — Lagos's largest active landfill — converting waste gases into measurable avoided emissions.",
    rationale:
      "Enables large-scale emissions quantification and avoided emissions accounting. Ideal for showcasing AI-based baseline and methane avoidance models at industrial scale.",
    mrvApproach:
      "AI-based methane avoidance modelling, gas flow monitoring, and avoided emissions accounting aligned with CDM and ISO 14064/67 methodologies.",
    methodology: "CDM / ISO 14064 — Avoided Methane Emissions",
    status: "Pipeline",
    expectedCredits: "20,000–50,000 tCO₂e/year",
    location: "Ojota, Lagos State",
    highlight: "Largest potential credit volume in the portfolio",
  },
  {
    slug: "greenplinth-clean-cooking",
    name: "Clean Cooking — GreenPlinth Africa",
    shortName: "GreenPlinth Cooking",
    type: "Household",
    partner: "GreenPlinth Africa Limited",
    description:
      "A pan-African green solutions company introducing efficient clean cooking technologies to Nigerian households, reducing biomass combustion and indoor air pollution.",
    rationale:
      "Illustrates community-level MRV using serial-number tracking, remote sensing, and verifier dashboard automation. Strong ISO 14064 data validation use case.",
    mrvApproach:
      "Serial-number stove tracking, household survey validation, remote sensing, and field verification. Verifier dashboard automation.",
    methodology: "Gold Standard / ISO 14064 — Household Energy",
    status: "Pilot",
    expectedCredits: "5,000–15,000 tCO₂e/year",
    location: "Greater Lagos Metropolitan Area",
    highlight: "Community-scale MRV at the household level",
  },
  {
    slug: "gokada-vehicle-electrification",
    name: "Vehicle Electrification — Gokada e-Mobility",
    shortName: "Gokada e-Mobility",
    type: "Transport",
    partner: "Gokada",
    description:
      "Electrifying 1,200 motorcycle taxis replacing equivalent ICE bikes across Lagos, eliminating tailpipe emissions and creating measurable GHG avoidance at transport scale.",
    rationale:
      "Live MRV dashboards tracking distance, kWh, and CO₂e avoided. Links with machine learning anomaly detection and automated reporting modules.",
    mrvApproach:
      "Distance and energy data from electric motorcycles, real-time dashboard monitoring, machine learning anomaly detection, and automated compliance reporting.",
    methodology: "Verra VCS — Transport Electrification",
    status: "Pilot",
    expectedCredits: "3,000–8,000 tCO₂e/year",
    location: "Lagos Metropolitan Area",
    highlight: "First e-mobility carbon project in Nigeria",
  },
  {
    slug: "wecyclers-waste-collection",
    name: "Waste Collection — Wecyclers",
    shortName: "Wecyclers",
    type: "Circular Economy",
    partner: "Wecyclers",
    description:
      "A Lagos-based social enterprise offering tech-enabled recycling services to low-income households, deploying cargo bikes to collect plastics and turn urban waste into raw material supply.",
    rationale:
      "Integrates geospatial MRV (GPS + weighbridge logs) with registry issuance, highlighting multi-data ingestion and integrity validation across dispersed community sites.",
    mrvApproach:
      "GPS tracking, weighbridge logs, geospatial MRV, digital registry issuance, and material flow accounting per collection cycle.",
    methodology: "Verra Plastic Waste / ISO 14064 — Circular Economy",
    status: "Active",
    expectedCredits: "1,000–4,000 tCO₂e/year",
    location: "Multiple LGAs, Lagos State",
    highlight: "Tech-enabled recycling creating community livelihoods",
  },
  {
    slug: "rensource-solar-micro-utility",
    name: "Solar Hybrid Micro Utility — Rensource",
    shortName: "Rensource Solar",
    type: "Renewable Energy",
    partner: "Rensource Energy",
    description:
      "A Lagos-based distributed energy company delivering clean solar micro-utilities to SME clusters on a Power-as-a-Service subscription, replacing diesel generators across urban Nigeria.",
    rationale:
      "Demonstrates scalable solar displacement of diesel generation with automated MRV and registry integration for SME-cluster credit issuance.",
    mrvApproach:
      "Inverter data ingestion, diesel displacement calculation, automated MRV and registry issuance aligned with CORSIA and ICVCM standards.",
    methodology: "I-REC(E) / ISO 14064 — Distributed Renewable Energy",
    status: "Pipeline",
    expectedCredits: "4,000–12,000 I-RECs/year",
    location: "Urban/Peri-urban Lagos",
    highlight: "Power-as-a-Service replacing diesel at SME scale",
  },
  {
    slug: "lafsinco-regenerative-agriculture",
    name: "Regenerative Agriculture — Lafsinco Park",
    shortName: "Lafsinco Agri",
    type: "Agriculture",
    partner: "Lafsinco Park",
    description:
      "A world-class 1.2 million sq ft logistics park in Lagos serving as a central hub to decarbonise food supply chains and regenerate soil and water using green urea fertiliser from waste-to-energy processes.",
    rationale:
      "Unique circular economy linkage between waste-to-energy hydrogen production and regenerative soil carbon sequestration. Strong narrative for global buyers.",
    mrvApproach:
      "Soil carbon sampling, supply chain lifecycle analysis, satellite monitoring of agricultural zones, and green urea production tracking.",
    methodology: "Verra VCS / Gold Standard — Soil Carbon & Agriculture",
    status: "Pipeline",
    expectedCredits: "8,000–25,000 tCO₂e/year",
    location: "Lagos Logistics Hub",
    highlight: "Circular link between waste-to-energy and soil regeneration",
  },
];
