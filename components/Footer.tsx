import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  Platform: [
    { href: "/about", label: "About" },
    { href: "/platform", label: "Technology" },
    { href: "/projects", label: "Projects" },
    { href: "/workplan", label: "Roadmap" },
  ],
  Invest: [
    { href: "/invest", label: "Investment Case" },
    { href: "/team", label: "Team" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-[#0A1A12] text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link href="/" className="flex items-center gap-3 mb-4 w-fit">
              <div className="w-9 h-9 rounded-sm bg-[#C9A84C] flex items-center justify-center">
                <span className="font-heading text-[#0A1A12] text-base font-700">LC</span>
              </div>
              <span className="font-heading text-white font-600 text-xl">Lagos Carbon</span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs font-body">
              Africa's first compliance-driven Environmental Market — transforming
              Lagos State's carbon challenge into investable opportunity.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-[#1B5E45]/50 text-[#C9A84C] text-xs font-body font-500">
                Article 6 Aligned
              </span>
              <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-[#1B5E45]/50 text-[#C9A84C] text-xs font-body font-500">
                LASEPA Partner
              </span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group} className="md:col-span-2">
              <h3 className="text-white/30 text-xs font-body font-600 uppercase tracking-widest mb-4">
                {group}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/60 hover:text-white text-sm font-body transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact / CTA */}
          <div className="md:col-span-3">
            <h3 className="text-white/30 text-xs font-body font-600 uppercase tracking-widest mb-4">
              Contact
            </h3>
            <p className="text-white/60 text-sm font-body mb-4">
              Interested in investing or listing a project?
            </p>
            <Link
              href="/invest"
              className="inline-flex items-center px-4 py-2.5 bg-[#C9A84C] text-[#0A1A12] text-sm font-600 font-body rounded-sm hover:bg-[#E8C96A] transition-colors"
            >
              Express Interest
            </Link>
          </div>
        </div>

        <Separator className="bg-white/10 mb-8" />

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-white/30 text-xs font-body">
            © {new Date().getFullYear()} Lagos Carbon. All rights reserved.
          </p>
          <p className="text-white/25 text-xs font-body max-w-lg leading-relaxed">
            This website is for informational purposes only and does not constitute a financial
            prospectus, offer to sell, or solicitation to buy securities. Environmental credits
            involve risk. Past performance is not indicative of future results.
          </p>
        </div>
      </div>
    </footer>
  );
}
