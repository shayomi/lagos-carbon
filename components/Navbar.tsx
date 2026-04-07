"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/platform", label: "Platform" },
  { href: "/team", label: "Team" },
  { href: "/workplan", label: "Roadmap" },
  { href: "/invest", label: "Invest" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBg = isHome
    ? scrolled
      ? "bg-[#0A1A12]/95 backdrop-blur-md border-b border-[#1B5E45]/40"
      : "bg-transparent"
    : "bg-[#0A1A12] border-b border-[#1B5E45]/40";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
      role="banner"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] rounded-sm"
            aria-label="Lagos Carbon — home"
          >
            <div className="w-8 h-8 rounded-sm bg-[#C9A84C] flex items-center justify-center flex-shrink-0">
              <span className="font-heading font-700 text-[#0A1A12] text-sm leading-none">LC</span>
            </div>
            <span className="font-heading text-white font-600 text-lg tracking-tight leading-none">
              Lagos Carbon
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-body font-500 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] rounded-sm px-1 ${
                  pathname === link.href
                    ? "text-[#C9A84C]"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Mobile trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/invest"
              className="hidden lg:inline-flex items-center px-4 py-2 bg-[#C9A84C] text-[#0A1A12] text-sm font-600 font-body rounded-sm hover:bg-[#E8C96A] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1A12]"
            >
              Get Started
            </Link>

            {/* Mobile hamburger */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-sm text-white hover:text-[#C9A84C] hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A84C]"
                aria-label="Open navigation menu"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-72 bg-[#0A1A12] border-l border-[#1B5E45]/40 p-0"
              >
                <div className="flex flex-col h-full p-6">
                  <Link
                    href="/"
                    className="flex items-center gap-3 mb-10"
                    onClick={() => setOpen(false)}
                  >
                    <div className="w-8 h-8 rounded-sm bg-[#C9A84C] flex items-center justify-center">
                      <span className="font-heading text-[#0A1A12] text-sm font-700">LC</span>
                    </div>
                    <span className="font-heading text-white font-600 text-lg">Lagos Carbon</span>
                  </Link>
                  <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className={`px-3 py-3 rounded-sm text-sm font-body font-500 transition-colors ${
                          pathname === link.href
                            ? "text-[#C9A84C] bg-[#1B5E45]/30"
                            : "text-white/70 hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>
                  <div className="mt-auto">
                    <Link
                      href="/invest"
                      onClick={() => setOpen(false)}
                      className="block w-full text-center px-4 py-3 bg-[#C9A84C] text-[#0A1A12] text-sm font-600 font-body rounded-sm hover:bg-[#E8C96A] transition-colors"
                    >
                      Get Started
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
