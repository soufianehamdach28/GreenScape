import ScrollReveal from "./ScrollReveal";

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  rating: number;
  index?: number;
}

export default function TestimonialCard({
  name,
  role,
  content,
  rating,
  index = 0,
}: TestimonialCardProps) {
  return (
    <ScrollReveal delay={index * 150}>
      <div className="bg-white rounded-3xl p-8 shadow-lg shadow-gray-100 hover:shadow-xl hover:shadow-green-500/10 transition-all duration-500 h-full flex flex-col">
        {/* Stars */}
        <div className="flex gap-1 mb-6">
          {Array.from({ length: rating }).map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-yellow-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        {/* Quote */}
        <p className="text-gray-600 leading-relaxed flex-1 mb-6 italic">
          &ldquo;{content}&rdquo;
        </p>

        {/* Author */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold font-heading text-lg">
            {name.charAt(0)}
          </div>
          <div>
            <p className="font-bold text-dark">{name}</p>
            <p className="text-sm text-gray-500">{role}</p>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
