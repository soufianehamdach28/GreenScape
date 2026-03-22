import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

interface BlogCardProps {
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  index?: number;
}

export default function BlogCard({
  title,
  slug,
  excerpt,
  date,
  category,
  image,
  index = 0,
}: BlogCardProps) {
  return (
    <ScrollReveal delay={index * 150}>
      <Link href={`/blog/${slug}`} className="group block h-full">
        <article className="bg-white rounded-3xl overflow-hidden shadow-lg shadow-gray-100 hover:shadow-xl hover:shadow-green-500/10 transition-all duration-500 h-full flex flex-col">
          <div className="relative h-52 overflow-hidden">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute top-4 left-4 px-4 py-1.5 bg-green-500 text-white text-xs font-bold uppercase rounded-full tracking-wider">
              {category}
            </span>
          </div>
          <div className="p-7 flex flex-col flex-1">
            <time className="text-sm text-gray-400 mb-3">{date}</time>
            <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-green-600 transition-colors leading-snug">
              {title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed flex-1">
              {excerpt}
            </p>
            <div className="mt-5 flex items-center gap-2 text-green-500 font-semibold text-sm">
              Read More
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  d="M1 8h14M9 2l6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </article>
      </Link>
    </ScrollReveal>
  );
}
