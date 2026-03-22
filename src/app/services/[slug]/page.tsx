import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "../../components/Button";
import ScrollReveal from "../../components/ScrollReveal";
import { services } from "../../data/siteData";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} Services | GreenScape`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  // Define some placeholder detailed features based on the service slug
  const features =
    service.slug === "lawn-care"
      ? ["Weekly and Bi-weekly Mowing", "Weed Control & Fertilization", "Aeration & Overseeding", "Seasonal Cleanup"]
      : service.slug === "garden-design"
      ? ["Custom 3D Concept Designs", "Native Plant Selection", "Hardscaping & Pathways", "Outdoor Lighting"]
      : service.slug === "irrigation"
      ? ["Smart Sprinkler Installation", "Drip Irrigation Setup", "System Maintenance & Repair", "Winterization"]
      : ["Health Assessments", "Precision Pruning", "Safe Removal", "New Tree Planting & Care"];

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-dark overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <Image src={service.image} alt="" fill className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-dark/80" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="inline-block text-green-400 text-sm font-semibold tracking-widest uppercase mb-4">
              Our Service
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {service.title}
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              {service.description}
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <ScrollReveal>
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={service.image}
                  alt={service.title}
                  width={800}
                  height={600}
                  className="w-full h-auto object-cover"
                />
              </div>
            </ScrollReveal>

            {/* Text details */}
            <div>
              <ScrollReveal>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mb-6">
                  Comprehensive {service.title}
                </h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  At GreenScape, we understand that every property is unique. Our {service.title.toLowerCase()} solutions are tailored to your specific environment, ensuring optimal health and beauty. We use industry-leading techniques and eco-friendly practices to deliver exceptional results that stand the test of time.
                </p>
                <h3 className="font-heading text-2xl font-bold text-dark mb-4">
                  Key Features of Our Service
                </h3>
                <ul className="space-y-4 mb-10">
                  {features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-500 shrink-0">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="flex flex-wrap items-center gap-4">
                  <Button href="/contact">Request an Estimate</Button>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 text-dark font-semibold hover:text-green-500 transition-colors"
                  >
                    View All Services
                  </Link>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
      
      {/* Mini CTA */}
      <section className="py-16 bg-cream">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="font-heading text-3xl font-bold text-dark mb-4">
            Need {service.title} for your property?
          </h2>
          <p className="text-gray-600 mb-8">
            Contact us today to schedule a free consultation with our landscaping experts.
          </p>
          <Button href="/contact" variant="primary">Get in Touch</Button>
        </div>
      </section>
    </>
  );
}
