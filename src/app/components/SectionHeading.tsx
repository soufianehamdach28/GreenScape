import ScrollReveal from "./ScrollReveal";

interface SectionHeadingProps {
  subtitle?: string;
  title: string;
  description?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionHeading({
  subtitle,
  title,
  description,
  centered = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <ScrollReveal
      className={`max-w-3xl mb-16 ${centered ? "mx-auto text-center" : ""}`}
    >
      {subtitle && (
        <span
          className={`inline-block text-sm font-semibold tracking-widest uppercase mb-4 ${
            light ? "text-green-300" : "text-green-500"
          }`}
        >
          {subtitle}
        </span>
      )}
      <h2
        className={`font-heading text-4xl md:text-5xl font-bold leading-tight mb-6 ${
          light ? "text-white" : "text-dark"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-lg leading-relaxed ${
            light ? "text-white/80" : "text-gray-600"
          }`}
        >
          {description}
        </p>
      )}
    </ScrollReveal>
  );
}
