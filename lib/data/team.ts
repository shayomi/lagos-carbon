export type TeamCategory = "Leadership" | "Knowledge" | "Operational" | "Market";

export interface TeamMember {
  id: string;
  name: string;
  title: string;
  category: TeamCategory;
  bio: string;
  credentials: string[];
  initials: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: "ibukun-adebayo",
    name: "Ibukun Adebayo",
    title: "Chief Executive Officer",
    category: "Leadership",
    bio: "28 years of leadership experience in the City of London across Capital Markets, Sustainable Finance, and International Market Development. Raised in excess of $40 billion for public and private sector clients. Formerly Head of Emerging Markets and Group Director, Sustainable Finance and Investment Strategy at the London Stock Exchange Group (LSEG). Founded and chaired LSEG's Africa Advisory Group and Sustainable Energy Initiative for Africa. Board member of the I-TRACK Foundation, managing the Standard supporting the International Energy Attributes Market and issuance of I-RECs.",
    credentials: ["London Stock Exchange Group", "I-TRACK Foundation Board", "$40B+ raised"],
    initials: "IA",
  },
  {
    id: "justin-reynolds",
    name: "Justin Reynolds",
    title: "Chief Operating Officer",
    category: "Leadership",
    bio: "Over 25 years of experience in venture building and leading teams across numerous jurisdictions for Founder Owner/Operators, Private Equity (Bain, VSS, KKR, Goldman, Blackstone), and Family Offices. Deep expertise across FinTech, DeepTech, AI, SaaS, Big Data, EdTech, SustainTech, Financial Markets, Government, Stock Exchanges, Environmental Markets, and Sovereigns.",
    credentials: ["Bain Capital", "KKR", "Goldman Sachs", "Blackstone"],
    initials: "JR",
  },
  {
    id: "eva-thorne",
    name: "Dr. Eva T. Thorne",
    title: "Chief Strategy Officer",
    category: "Leadership",
    bio: "Former partner at Xynteo, a sustainability consultancy. Led the Europe Delivers platform working with CEO-level executives at MasterCard, ABB, SAP, Shell, Tata, Scania, and Santander. Previously led work on the digital divide and Africa's 4th industrial revolution at the Tony Blair Institute for Global Change, and served as Director of Policy and Research for Tony Blair Associates — Government Advisory. Strategic advisor to Liberia's National Oil Company (NOCAL). Holds a doctorate in Political Science from MIT and an undergraduate degree in History from Harvard University.",
    credentials: ["MIT Political Science PhD", "Harvard BA", "Tony Blair Institute", "Xynteo Partner"],
    initials: "ET",
  },
  {
    id: "casper-vander-tak",
    name: "Casper Vander Tak",
    title: "Environmental & Climate Economist",
    category: "Knowledge",
    bio: "30+ years of experience including 28 years focused on climate change and 24 years in carbon markets. Expert in Climate Finance and Policy; led assignments for the World Bank, UN agencies, EU bodies, and development banks. Developed the first renewable energy certificate trading system (1997–98); advised China's national ETS (2014–15). Prepared GCF proposals totalling $3 billion in investments.",
    credentials: ["World Bank", "UN Agencies", "China ETS Advisor", "$3B GCF proposals"],
    initials: "CV",
  },
  {
    id: "geoff-fowler",
    name: "Dr. Geoff Fowler",
    title: "Senior Research Fellow, Imperial College London",
    category: "Knowledge",
    bio: "Senior Research Fellow at Imperial College London with 30+ years of research experience in waste management, carbon science, and energy. Specialist in carbon technologies including carbonisation, gasification, and activated carbon manufacture.",
    credentials: ["Imperial College London", "Carbon Science", "Waste Management"],
    initials: "GF",
  },
  {
    id: "nastash-rothbucher-thomas",
    name: "Nastash Rothbucher-Thomas",
    title: "Engineering & Sustainability Leader",
    category: "Knowledge",
    bio: "Engineering Leader with 19+ years of experience in sustainability and technological innovation. 10+ years as a research fellow in sustainable construction and materials science. Holds BEng(Hons) in Civil Engineering, MSc in Environmental & Urban Engineering, MBA in Construction Management. Certified BREEAM International Assessor, AQUA-HQE Consultant, and Climate Reality Leader.",
    credentials: ["BREEAM International Assessor", "AQUA-HQE Consultant", "Climate Reality Leader"],
    initials: "NT",
  },
  {
    id: "andy-creak",
    name: "Andy Creak",
    title: "Technology Executive & Co-founder, Cofunds",
    category: "Operational",
    bio: "Seasoned technology executive with 25+ years in trading and investment platforms. Co-founder of Cofunds, the UK's largest investment platform (£200 billion+ in assets). CEO of Kana Earth.",
    credentials: ["Cofunds Co-founder", "£200B+ platform", "Kana Earth CEO"],
    initials: "AC",
  },
  {
    id: "callum-hill",
    name: "Professor Callum Hill",
    title: "Professor of Materials Science",
    category: "Operational",
    bio: "Professor of Materials Science specialising in renewable and sustainable materials. Expert in carbon footprinting, LCA, and sustainable construction. Author of 130+ peer-reviewed papers, 80 conference papers, two textbooks, and seven book chapters.",
    credentials: ["130+ peer-reviewed papers", "Carbon Footprinting", "LCA Expert"],
    initials: "CH",
  },
  {
    id: "steve-vinnicome",
    name: "Steve Vinnicome",
    title: "Capital Markets Leader",
    category: "Market",
    bio: "Capital Markets Leader with 25+ years of experience. Former Partner at Accenture, UK CEO at Capco, and CEO of MACH. Advises investment banks and asset managers on complex operational, regulatory, and technological challenges.",
    credentials: ["Accenture Partner", "Capco UK CEO", "MACH CEO"],
    initials: "SV",
  },
];
