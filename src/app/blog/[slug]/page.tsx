import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "../../components/ScrollReveal";
import { blogPosts } from "../../data/siteData";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 bg-dark overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <Image src={post.image} alt="" fill className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-dark/80" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="inline-block px-4 py-1.5 bg-green-500 text-white text-xs font-bold uppercase rounded-full tracking-wider mb-6">
              {post.category}
            </span>
            <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              {post.title}
            </h1>
            <time className="text-gray-400">{post.date}</time>
          </ScrollReveal>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal>
            <div className="rounded-3xl overflow-hidden mb-12 shadow-2xl">
              <Image
                src={post.image}
                alt={post.title}
                width={800}
                height={450}
                className="w-full object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <article className="prose prose-lg max-w-none prose-headings:font-heading prose-headings:text-dark prose-p:text-gray-600 prose-p:leading-relaxed prose-a:text-green-500 prose-a:no-underline hover:prose-a:underline prose-strong:text-dark prose-li:text-gray-600">
              {post.content.split("\n\n").map((paragraph, i) => {
                if (paragraph.startsWith("## ")) {
                  return (
                    <h2 key={i} className="text-2xl font-bold mt-10 mb-4">
                      {paragraph.replace("## ", "")}
                    </h2>
                  );
                }
                if (paragraph.startsWith("- ")) {
                  const items = paragraph.split("\n").filter(Boolean);
                  return (
                    <ul key={i} className="space-y-2 my-6">
                      {items.map((item, j) => (
                        <li key={j} className="flex items-start gap-2">
                          <svg
                            className="w-5 h-5 text-green-500 mt-0.5 shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span>{item.replace("- **", "").replace("**:", ":").replace("- ", "")}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                return (
                  <p key={i} className="mb-6">
                    {paragraph}
                  </p>
                );
              })}
            </article>
          </ScrollReveal>

          {/* Back link */}
          <ScrollReveal>
            <div className="border-t border-gray-200 pt-10 mt-16">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-green-500 font-semibold hover:text-green-600 transition-colors group"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                >
                  <path
                    d="M15 8H1M7 2L1 8l6 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Back to All Posts
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
