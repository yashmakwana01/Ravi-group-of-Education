export default function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} mb-10 max-w-3xl`}>
      {eyebrow && <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-navy/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-navy">{eyebrow}</span>}
      <h1 className="font-heading text-3xl font-bold text-navy sm:text-4xl">{title}</h1>
      {description && <p className="mt-2 text-sm text-slate-600 sm:text-base">{description}</p>}
    </div>
  );
}
