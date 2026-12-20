import { useState } from 'react';
import { MapPin } from 'lucide-react';
import DetailModal from '../components/DetailModal.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { useEnquiry } from '../components/PopupForm.jsx';
import { regularColleges } from '../services/siteData.js';

export default function RegularColleges() {
  const [selected, setSelected] = useState(null);
  const { openEnquiry } = useEnquiry();
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading eyebrow="Regular Admission" title="Our University Partners" description="Explore our university partners and contact our admissions team for regular admission guidance." />
          <button type="button" onClick={() => openEnquiry('Regular')} className="shrink-0 rounded-lg border-2 border-navy px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white">Inquire for Regular Mode</button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {regularColleges.map((college) => (
            <article key={college.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-3 shadow-card transition hover:shadow-cardHover">
              <img src={college.image} alt={`${college.name} campus`} className="h-44 w-full rounded-xl object-cover" loading="lazy" />
              <div className="flex flex-1 flex-col px-2 pb-2 pt-4">
                <h2 className="mb-2 font-heading text-lg font-bold leading-snug text-navy">{college.name}</h2>
                <p className="mb-3 flex items-center gap-1.5 text-sm text-slate-500"><MapPin className="h-4 w-4 shrink-0" />{college.location}</p>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600">{college.intro}</p>
                <button type="button" onClick={() => setSelected(college)} className="mt-auto w-full rounded-full bg-crimson py-3 text-sm font-bold text-white transition hover:bg-crimson-dark">Know More</button>
              </div>
            </article>
          ))}
        </div>
      </div>
      {selected && <DetailModal title={selected.name} onClose={() => setSelected(null)}>
        <div className="space-y-4 text-sm">
          <img src={selected.image} alt={`${selected.name} campus`} className="h-52 w-full rounded-xl object-cover" />
          <p className="flex items-center gap-1.5 text-slate-500"><MapPin className="h-4 w-4 shrink-0" />{selected.location}</p>
          <p className="leading-relaxed text-slate-700">{selected.intro}</p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <a href={selected.website} target="_blank" rel="noopener noreferrer" className="font-semibold text-crimson hover:underline">Visit Official Website</a>
            <button type="button" onClick={() => { const college = selected; setSelected(null); openEnquiry('Regular', college.name); }} className="rounded-lg bg-crimson px-6 py-2.5 text-sm font-bold text-white transition hover:bg-crimson-dark">Admission Inquiry</button>
          </div>
        </div>
      </DetailModal>}
    </section>
  );
}
