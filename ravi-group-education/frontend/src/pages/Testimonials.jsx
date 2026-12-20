import { Star } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { testimonials } from '../services/siteData.js';

export default function Testimonials() {
  return (
    <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Student Voices" title="Student Testimonials" centered />
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.id} className="flex flex-col rounded-2xl border border-slate-200 bg-slatebg p-6 shadow-card">
              <div className="mb-3 flex gap-0.5 text-amber-400" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, index) => <Star key={index} className="h-4 w-4 fill-amber-400" />)}</div>
              <blockquote className="mb-5 flex-1 text-sm italic leading-relaxed text-slate-700">“{item.quote}”</blockquote>
              <div className="flex items-center gap-3 border-t border-slate-200 pt-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-navy font-heading text-sm font-bold text-white">{item.name.charAt(0)}</span>
                <div><h2 className="font-heading text-sm font-bold text-navy">{item.name}</h2><p className="text-xs font-medium text-crimson">{item.mode}</p></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
