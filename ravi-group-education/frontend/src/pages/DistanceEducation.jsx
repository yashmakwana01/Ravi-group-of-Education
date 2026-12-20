import { BookOpen } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';
import { useEnquiry } from '../components/PopupForm.jsx';
import { distanceUniversities } from '../services/siteData.js';

export default function DistanceEducation() {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading eyebrow="Distance Education (ODL)" title="Distance Education Partners" description="Independently managed Open & Distance Learning (ODL) partner universities with clear eligibility, fee structure, and admission steps." />
          <button type="button" onClick={() => openEnquiry('Distance')} className="shrink-0 rounded-lg bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-soft">Apply for Distance Mode</button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {distanceUniversities.map((university) => (
            <article key={university.id} className="flex flex-col rounded-2xl border border-slate-200 bg-slatebg p-6 shadow-card transition hover:shadow-cardHover">
              <div className="mb-4 flex items-start justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-white"><BookOpen className="h-6 w-6" /></span>
                <span className="rounded-full bg-navy/10 px-2.5 py-1 text-[11px] font-semibold text-navy">{university.approvals}</span>
              </div>
              <h2 className="mb-2 font-heading text-lg font-bold text-navy">{university.name}</h2>
              <p className="mb-4 flex-1 text-sm text-slate-600">{university.intro}</p>
              <div className="mb-5 space-y-1.5 rounded-xl border border-slate-200 bg-white p-3.5 text-xs text-slate-700">
                <p><strong className="text-navy">ODL Programmes:</strong> {university.programmes.join(', ')}</p>
                <p><strong className="text-navy">Fee Structure:</strong> {university.fees}</p>
                <p><strong className="text-navy">Eligibility:</strong> {university.eligibility}</p>
                <p><strong className="text-navy">Admission Process:</strong> {university.process}</p>
              </div>
              <button type="button" onClick={() => openEnquiry('Distance', university.name)} className="w-full rounded-lg bg-navy py-2.5 text-xs font-bold text-white transition hover:bg-navy-soft">Apply Now — Distance Mode</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
