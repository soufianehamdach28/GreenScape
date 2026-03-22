"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "./Button";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    subLinks: [
      { label: "Lawn Care", href: "/services/lawn-care" },
      { label: "Garden Design", href: "/services/garden-design" },
      { label: "Irrigation Systems", href: "/services/irrigation" },
      { label: "Tree Planting", href: "/services/tree-planting" },
    ]
  },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubnavOpen, setMobileSubnavOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 pt-6 pb-2 pointer-events-none transition-all duration-300">
      <nav
        className={`pointer-events-auto max-w-6xl mx-auto px-4 md:px-6 py-3 flex items-center justify-between bg-white rounded-full transition-shadow duration-300 ${
          scrolled ? "shadow-xl shadow-black/10" : "shadow-lg"
        }`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full flex items-center justify-center bg-dark text-white shadow-sm shrink-0">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 22c-4-4-8-7.5-8-11a8 8 0 0116 0c0 3.5-4 7-8 11z"
                fill="white"
                opacity="0.3"
              />
              <path
                d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z"
                stroke="white"
                strokeWidth="1.5"
                fill="none"
              />
              <path
                d="M12 6v8M9 10c1.5-2 3-3 3-3s1.5 1 3 3"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="text-xl font-bold font-heading text-dark">
            GreenScape
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));

            return (
              <div key={link.href} className="relative group">
                <Link
                  href={link.href}
                  className={`text-[13px] font-bold tracking-wider uppercase transition-colors duration-300 hover:text-green-500 flex items-center gap-1.5 py-4 ${
                    isActive ? "text-green-500" : "text-dark"
                  }`}
                >
                  {link.label}
                  {link.subLinks && (
                    <svg
                      className="w-3 h-3 stroke-[3] transition-transform duration-300 group-hover:rotate-180"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  )}
                </Link>

                {/* Dropdown */}
                {link.subLinks && (
                  <div className="absolute top-[85%] left-1/2 -translate-x-1/2 w-56 bg-white rounded-2xl shadow-xl shadow-black/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 translate-y-2 group-hover:translate-y-0 overflow-hidden py-3 border border-gray-100">
                    {link.subLinks.map((subLink) => (
                      <Link
                        key={subLink.href}
                        href={subLink.href}
                        className="block px-5 py-2.5 text-sm font-medium text-gray-600 hover:text-green-500 hover:bg-green-50/50 transition-colors"
                      >
                        {subLink.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-6">
          <button className="text-dark hover:text-green-500 transition-colors" aria-label="Search">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <Button href="/contact" size="sm">
            Get Started
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex flex-col gap-1.5 p-2 pointer-events-auto"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-dark transition-all duration-300 ${
              mobileOpen ? "rotate-45 translate-y-2" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-dark transition-all duration-300 ${
              mobileOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-dark transition-all duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-2" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden pointer-events-auto absolute top-full left-4 right-4 mt-2 bg-white rounded-3xl shadow-2xl transition-all duration-300 overflow-hidden ${
          mobileOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-2">
          {navLinks.map((link) => (
            <div key={link.href}>
              <div className="flex items-center justify-between">
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 text-dark font-bold text-lg hover:text-green-500 transition-colors"
                >
                  {link.label}
                </Link>
                {link.subLinks && (
                  <button
                    onClick={() => setMobileSubnavOpen(!mobileSubnavOpen)}
                    className="p-2 text-gray-400 hover:text-green-500 transition-colors"
                    aria-label="Toggle sub-menu"
                  >
                    <svg
                      className={`w-5 h-5 transition-transform duration-300 ${
                        mobileSubnavOpen ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                )}
              </div>
              
              {/* Mobile Subnav */}
              {link.subLinks && (
                <div
                  className={`pl-4 flex flex-col gap-2 overflow-hidden transition-all duration-300 ${
                    mobileSubnavOpen ? "max-h-48 opacity-100 mt-2" : "max-h-0 opacity-0 mt-0"
                  }`}
                >
                  {link.subLinks.map((subLink) => (
                    <Link
                      key={subLink.href}
                      href={subLink.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1.5 text-gray-500 font-medium hover:text-green-500 transition-colors"
                    >
                      {subLink.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <Button href="/contact" size="md" className="w-full">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
