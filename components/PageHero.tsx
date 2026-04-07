interface PageHeroProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
}

export function PageHero({ eyebrow, heading, subheading }: PageHeroProps) {
  return (
    <section className="mesh-dark pt-44 pb-28 px-4 sm:px-6 lg:px-8" aria-label="Page header">
      <div className="max-w-7xl mx-auto">
        {eyebrow && (
          <span className="inline-block text-xs font-body font-600 uppercase tracking-widest text-[#C9A84C] mb-4">
            {eyebrow}
          </span>
        )}
        <div className="w-10 h-0.5 bg-[#C9A84C] mb-6" />
        <h1 className="font-heading font-600 text-h1 text-white max-w-3xl leading-tight">
          {heading}
        </h1>
        {subheading && (
          <p className="mt-4 text-lead font-body text-white/60 max-w-2xl leading-relaxed">
            {subheading}
          </p>
        )}
      </div>
    </section>
  );
}
