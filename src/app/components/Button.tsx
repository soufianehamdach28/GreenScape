import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  arrow?: boolean;
}

export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  type = "button",
  arrow = true,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 cursor-pointer";

  const variants = {
    primary:
      "bg-green-500 text-white hover:bg-green-600 hover:shadow-lg hover:shadow-green-500/25",
    secondary:
      "bg-white text-dark hover:bg-green-50 border border-gray-200 hover:border-green-300",
    outline:
      "bg-transparent text-white border-2 border-white/40 hover:bg-white/10 hover:border-white",
  };

  const sizes = {
    sm: "px-5 py-2.5 text-sm",
    md: "px-7 py-3.5 text-base",
    lg: "px-9 py-4 text-lg",
  };

  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  const arrowIcon = arrow ? (
    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/20 transition-transform duration-300 group-hover:translate-x-1">
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1 7h12M8 2l5 5-5 5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  ) : null;

  if (href) {
    return (
      <Link href={href} className={`group ${classes}`}>
        {children}
        {arrowIcon}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`group ${classes}`}>
      {children}
      {arrowIcon}
    </button>
  );
}
