type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
};

export default function Logo({ variant = "dark", className = "" }: LogoProps) {
  return (
    <span
      className={`brand-logo brand-logo--${variant} ${className}`}
      role="img"
      aria-label="Webinfitech Solutions"
    >
      <img
        src="/webinfitech-solutions-logo-transparent.png"
        alt=""
        width={930}
        height={300}
        className="block h-auto w-full"
      />
    </span>
  );
}
