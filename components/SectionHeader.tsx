interface SectionHeaderProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  heading,
  subheading,
  align = "left",
  light = false,
}: SectionHeaderProps) {
  const textAlign = align === "center" ? "text-center items-center" : "text-left items-start";
  const headingColor = light ? "text-white" : "text-[#0A1A12]";
  const eyebrowColor = light ? "text-[#C9A84C]" : "text-[#C9A84C]";
  const subheadingColor = light ? "text-white/60" : "text-[#6B8F71]";

  return (
    <div className={`flex flex-col gap-4 ${textAlign}`}>
      {eyebrow && (
        <span
          className={`text-xs font-body font-600 uppercase tracking-widest ${eyebrowColor}`}
          aria-hidden="true"
        >
          {eyebrow}
        </span>
      )}
      <div className={`w-10 h-0.5 bg-[#C9A84C] ${align === "center" ? "self-center" : ""}`} />
      <h2 className={`font-heading font-600 text-h2 ${headingColor} max-w-2xl mt-1`}>
        {heading}
      </h2>
      {subheading && (
        <p className={`text-lead font-body ${subheadingColor} max-w-xl leading-relaxed mt-1`}>
          {subheading}
        </p>
      )}
    </div>
  );
}
