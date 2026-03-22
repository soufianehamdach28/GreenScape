import type { Metadata } from "next";
import Image from "next/image";
import BlogCard from "../components/BlogCard";
import ScrollReveal from "../components/ScrollReveal";
import { blogPosts } from "../data/siteData";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Expert landscaping tips, garden design inspiration, and seasonal advice from the GreenScape team.",
};

export default function BlogPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 bg-dark overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/service-lawn-care.png"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-dark/80" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="inline-block text-green-400 text-sm font-semibold tracking-widest uppercase mb-4">
              Our Blog
            </span>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-white mb-6">
              Tips, Insights & Inspiration
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Stay up to date with the latest trends, seasonal advice, and
              expert tips from our landscaping professionals.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, i) => (
              <BlogCard key={post.slug} {...post} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 md:py-32 bg-cream">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-dark mb-4">
              Never Miss an Update
            </h2>
            <p className="text-gray-600 mb-8">
              Subscribe to get seasonal tips and exclusive offers delivered to
              your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full border border-gray-200 bg-white focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500/20 transition-all"
              />
              <button
                type="submit"
                className="px-8 py-4 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
