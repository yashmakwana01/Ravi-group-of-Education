import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { faqs } from '../services/siteData.js';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(-1);
  return (
    <section className="border-t border-slate-200 bg-slatebg py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Help & Guidance" title="Frequently Asked Questions" centered />
        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const open = openIndex === index;
            return (
              <article key={faq.q} className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                <button type="button" aria-expanded={open} onClick={() => setOpenIndex(open ? -1 : index)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-sm font-semibold text-navy transition hover:bg-slate-50 sm:text-base">
                  {faq.q}<ChevronDown className={`h-5 w-5 shrink-0 text-crimson transition-transform ${open ? 'rotate-180' : ''}`} />
                </button>
                {open && <div className="border-t border-slate-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600">{faq.a}</div>}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
