import type { Metadata } from "next";
import Image from "next/image";
import Button from "../components/Button";
import ScrollReveal from "../components/ScrollReveal";
import { stats } from "../data/siteData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about GreenScape's mission, our team of expert landscapers, and our commitment to creating beautiful, sustainable outdoor environments.",
};

const values = [
  {
    title: "Sustainability",
    description:
      "We use eco-friendly practices, native plants, and water-wise techniques to minimize environmental impact.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
  },
  {
    title: "Quality Craftsmanship",
    description:
      "Every project is executed with precision, from initial design to the final planting, ensuring lasting beauty.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
        />
      </svg>
    ),
  },
  {
    title: "Client Partnership",
    description:
      "We listen, collaborate, and refine until your vision comes to life — because your satisfaction is our standard.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
    ),
  },
  {
    title: "Innovation",
    description:
      "We stay at the forefront of landscape technology, from smart irrigation to cutting-edge design software.",
    icon: (
      <svg
        className="w-8 h-8"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
        />
      </svg>
    ),
  },
];

const team = [
  { name: "Robert Greenfield", role: "Founder & Lead Designer", initial: "R" },
  { name: "Emily Thornton", role: "Senior Horticulturist", initial: "E" },
  { name: "Marcus Rivera", role: "Project Manager", initial: "M" },
  { name: "Sophie Blackwell", role: "Landscape Architect", initial: "S" },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/hero-bg.png"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-dark/80" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="inline-block text-green-400 text-sm font-semibold tracking-widest uppercase mb-4">
              About Us
            </span>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
              Our Story & Mission
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              For over 15 years, GreenScape has been dedicated to creating
              outdoor spaces that inspire, sustain, and endure.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/about-section.png"
                  alt="GreenScape garden pathway"
                  width={600}
                  height={500}
                  className="w-full object-cover"
                />
              </div>
            </ScrollReveal>
            <div>
              <ScrollReveal>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-dark mb-6">
                  Building Landscapes That Last Generations
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  GreenScape was founded in 2010 by Robert Greenfield, a
                  passionate horticulturist who believed that every property
                  deserves a landscape that reflects its owner&apos;s vision while
                  respecting the natural environment.
                </p>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  What started as a small lawn care operation has grown into a
                  full-service landscaping company with a team of 50+ certified
                  professionals. We serve residential estates, commercial
                  properties, and public spaces across the region.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={400}>
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="bg-cream rounded-2xl p-5 text-center"
                    >
                      <div className="text-3xl font-bold font-heading text-green-500">
                        {stat.value}
                      </div>
                      <div className="text-sm text-gray-500 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block text-green-500 text-sm font-semibold tracking-widest uppercase mb-4">
              Our Values
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-dark">
              What Drives Us Every Day
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <ScrollReveal key={value.title} delay={i * 150}>
                <div className="bg-white rounded-3xl p-8 text-center hover:shadow-xl hover:shadow-green-500/10 transition-all duration-500 h-full">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-green-50 flex items-center justify-center text-green-500">
                    {value.icon}
                  </div>
                  <h3 className="font-heading text-xl font-bold mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block text-green-500 text-sm font-semibold tracking-widest uppercase mb-4">
              Our Team
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-dark">
              Meet The Experts
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 150}>
                <div className="text-center group">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold font-heading text-4xl group-hover:bg-green-500 group-hover:text-white transition-all duration-500">
                    {member.initial}
                  </div>
                  <h3 className="font-heading text-xl font-bold">
                    {member.name}
                  </h3>
                  <p className="text-gray-500 text-sm mt-1">{member.role}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-green-500">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Let&apos;s Create Something Beautiful Together
            </h2>
            <p className="text-white/85 text-lg mb-10">
              Ready to transform your outdoor space? Reach out for a free
              consultation.
            </p>
            <Button href="/contact" variant="outline" size="lg">
              Contact Us Today
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
