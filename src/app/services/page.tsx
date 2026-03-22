import type { Metadata } from "next";
import Image from "next/image";
import Button from "../components/Button";
import ServiceCard from "../components/ServiceCard";
import ScrollReveal from "../components/ScrollReveal";
import { services } from "../data/siteData";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Explore GreenScape's full range of professional landscaping services including lawn care, garden design, irrigation systems, and tree planting.",
};

const processSteps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "We start with a free on-site assessment to understand your vision, property, and budget.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "Our landscape architects create a detailed plan with 3D visualizations for your approval.",
  },
  {
    number: "03",
    title: "Implementation",
    description:
      "Our skilled teams bring the design to life with precision craftsmanship and quality materials.",
  },
  {
    number: "04",
    title: "Maintenance",
    description:
      "We offer ongoing care programs to keep your landscape thriving and beautiful year-round.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/service-garden-design.png"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-dark/80" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="inline-block text-green-400 text-sm font-semibold tracking-widest uppercase mb-4">
              Our Services
            </span>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
              Professional Landscaping Solutions
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              From concept to completion, we offer comprehensive landscaping
              services that transform ordinary spaces into extraordinary
              environments.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} {...service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Descriptions */}
      {services.map((service, i) => (
        <section
          key={service.slug}
          className={`py-24 md:py-32 ${i % 2 === 0 ? "bg-cream" : ""}`}
        >
          <div className="max-w-7xl mx-auto px-6">
            <div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                i % 2 !== 0 ? "lg:[direction:rtl]" : ""
              }`}
            >
              <ScrollReveal>
                <div className="rounded-3xl overflow-hidden shadow-2xl lg:[direction:ltr]">
                  <Image
                    src={service.image}
                    alt={service.title}
                    width={600}
                    height={400}
                    className="w-full object-cover"
                  />
                </div>
              </ScrollReveal>
              <div className="lg:[direction:ltr]">
                <ScrollReveal>
                  <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mb-6">
                    {service.title}
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {[
                      "Free initial consultation",
                      "Custom solutions for your property",
                      "Licensed and insured professionals",
                      "Satisfaction guaranteed",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <svg
                          className="w-5 h-5 text-green-500 shrink-0"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-gray-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <Button href="/contact">Get a Quote</Button>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Process */}
      <section className="py-24 md:py-32 bg-dark">
        <div className="max-w-7xl mx-auto px-6">
          <ScrollReveal className="text-center mb-16">
            <span className="inline-block text-green-400 text-sm font-semibold tracking-widest uppercase mb-4">
              How We Work
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white">
              Our Simple 4-Step Process
            </h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, i) => (
              <ScrollReveal key={step.number} delay={i * 150}>
                <div className="text-center relative">
                  <div className="text-7xl font-bold font-heading text-white/10 mb-4">
                    {step.number}
                  </div>
                  <h3 className="font-heading text-xl font-bold text-white mb-3">
                    {step.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {step.description}
                  </p>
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
              Start Your Landscape Transformation
            </h2>
            <p className="text-white/85 text-lg mb-10">
              Contact us today for a free, no-obligation consultation and quote.
            </p>
            <Button href="/contact" variant="outline" size="lg">
              Request Free Consultation
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
