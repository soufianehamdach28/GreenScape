import Image from "next/image";
import ScrollReveal from "./ScrollReveal";

interface ServiceCardProps {
  title: string;
  description: string;
  image: string;
  index?: number;
}

export default function ServiceCard({
  title,
  description,
  image,
  index = 0,
}: ServiceCardProps) {
  return (
    <ScrollReveal delay={index * 150}>
      <div className="group bg-cream rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-green-500/10 hover:-translate-y-2">
        <div className="relative h-56 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:rotate-45">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-green-500"
            >
              <path d="M7 17L17 7M17 7H7M17 7v10" />
            </svg>
          </div>
        </div>
        <div className="p-7">
          <h3 className="font-heading text-xl font-bold mb-3 group-hover:text-green-600 transition-colors">
            {title}
          </h3>
          <p className="text-gray-600 leading-relaxed text-sm">{description}</p>
        </div>
      </div>
    </ScrollReveal>
  );
}
