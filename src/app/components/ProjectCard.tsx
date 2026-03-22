import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  index?: number;
}

export default function ProjectCard({
  title,
  category,
  image,
  index = 0,
}: ProjectCardProps) {
  return (
    <ScrollReveal delay={index * 100}>
      <div className="group relative rounded-3xl overflow-hidden cursor-pointer aspect-[4/3]">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          <span className="text-green-300 text-sm font-semibold uppercase tracking-wider">
            {category}
          </span>
          <h3 className="text-white font-heading text-xl font-bold mt-1">
            {title}
          </h3>
        </div>

        {/* Hover arrow */}
        <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 17L17 7M17 7H7M17 7v10" />
          </svg>
        </div>
      </div>
    </ScrollReveal>
  );
}
