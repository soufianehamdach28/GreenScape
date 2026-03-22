import Image from "next/image";
import Button from "./components/Button";
import SectionHeading from "./components/SectionHeading";
import ServiceCard from "./components/ServiceCard";
import TestimonialCard from "./components/TestimonialCard";
import BlogCard from "./components/BlogCard";
import ProjectCard from "./components/ProjectCard";
import ScrollReveal from "./components/ScrollReveal";
import {
  services,
  projects,
  testimonials,
  blogPosts,
  stats,
} from "./data/siteData";

export default function Home() {
  return (
    <>
      {/* ───── HERO SECTION ───── */}
      <section className="relative min-h-screen flex items-center">
        {/* Background */}
        <Image
          src="/images/hero-bg.png"
          alt="Beautiful landscaped garden at golden hour"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 w-full">
          <div className="max-w-2xl">
            <ScrollReveal>
              <span className="inline-block text-green-400 text-sm font-semibold tracking-widest uppercase mb-6">
                Professional Landscaping Services
              </span>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-8">
                Sustainable Landscaping for a Thriving Future
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={400}>
              <p className="text-white/80 text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
                We transform outdoor spaces into stunning, sustainable
                landscapes that enhance your property and nurture the
                environment.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={600}>
              <div className="flex flex-wrap items-center gap-4">
                <Button href="/contact" size="lg">
                  Explore Solutions
                </Button>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-white">4.9</span>
                  <svg
                    className="w-6 h-6 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="text-white/70 text-sm">1,458 reviews</span>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
          <div className="w-8 h-12 rounded-full border-2 border-white/40 flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 bg-white/70 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* ───── PARTNERS BAR ───── */}
      <section className="py-12 bg-cream border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-40">
            {["GrowTech", "EcoWorks", "NaturePlus", "GreenLeaf", "AgriCo"].map(
              (name) => (
                <span
                  key={name}
                  className="text-2xl font-bold font-heading text-gray-700 tracking-wider"
                >
                  {name}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* ───── SERVICES SECTION ───── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="What We Do"
            title="Expert Landscaping Services Tailored to Your Needs"
            description="From routine maintenance to complete landscape transformations, we deliver results that exceed expectations."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} {...service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ───── ABOUT PREVIEW ───── */}
      <section className="py-24 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <Image
                    src="/images/about-section.png"
                    alt="Beautiful garden pathway"
                    width={600}
                    height={500}
                    className="w-full object-cover"
                  />
                </div>
                {/* Floating stat card */}
                <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-6 shadow-xl hidden md:block">
                  <div className="text-4xl font-bold font-heading text-green-500">
                    15+
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    Years of Experience
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <div>
              <ScrollReveal>
                <span className="inline-block text-sm font-semibold tracking-widest uppercase text-green-500 mb-4">
                  About GreenScape
                </span>
              </ScrollReveal>
              <ScrollReveal delay={150}>
                <h2 className="font-heading text-4xl md:text-5xl font-bold leading-tight mb-6 text-dark">
                  Committed to Creating Beautiful, Sustainable Landscapes
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={300}>
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  Since 2010, GreenScape has been transforming outdoor spaces
                  across the region. Our team of certified horticulturists and
                  landscape architects brings a unique blend of creativity,
                  technical expertise, and environmental consciousness to every
                  project.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={450}>
                <div className="grid grid-cols-2 gap-6 mb-10">
                  {stats.map((stat) => (
                    <div key={stat.label} className="text-center">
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
              <ScrollReveal delay={600}>
                <Button href="/about">Learn More</Button>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───── CTA SECTION ───── */}
      <section className="relative py-24 md:py-32 bg-green-500 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full translate-x-1/3 translate-y-1/3" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Ready to Transform Your Outdoor Space?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="text-white/85 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
              Get a free consultation and discover how we can turn your
              landscape dreams into reality.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={400}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Button href="/contact" variant="outline" size="lg">
                Get Free Quote
              </Button>
              <Button href="/services" variant="outline" size="lg" arrow={false}>
                Our Services
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ───── PORTFOLIO SECTION ───── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Our Portfolio"
            title="Recent Landscape Transformations"
            description="Every project tells a story of collaboration, creativity, and attention to detail."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} {...project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ───── TESTIMONIALS SECTION ───── */}
      <section className="py-24 md:py-32 bg-cream">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="Client Stories"
            title="What Our Clients Say About Us"
            description="Don't just take our word for it — hear directly from homeowners and businesses who trusted us."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <TestimonialCard
                key={testimonial.name}
                {...testimonial}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ───── BLOG PREVIEW ───── */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading
            subtitle="From the Blog"
            title="Latest Tips & Insights"
            description="Stay informed with expert advice on landscaping, garden care, and outdoor living."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <BlogCard key={post.slug} {...post} index={i} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button href="/blog" variant="secondary">
              View All Posts
            </Button>
          </div>
        </div>
      </section>

      {/* ───── NEWSLETTER SECTION ───── */}
      <section className="py-24 md:py-32 bg-dark">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="inline-block text-green-400 text-sm font-semibold tracking-widest uppercase mb-4">
              Stay Connected
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Join Our Green Community
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">
              Subscribe to our newsletter for seasonal tips, exclusive offers,
              and landscaping inspiration delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-gray-500 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all"
              />
              <Button type="submit" size="md">
                Subscribe
              </Button>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
