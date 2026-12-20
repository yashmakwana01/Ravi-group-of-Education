import { useState } from 'react';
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
          <SectionHeading eyebrow="Regular Admission" title="Ravi Group of Colleges" description="Explore regular campus programmes and contact our admissions team for verified institution and course details." />
          <button type="button" onClick={() => openEnquiry('Regular')} className="shrink-0 rounded-lg border-2 border-navy px-5 py-2.5 text-sm font-semibold text-navy transition hover:bg-navy hover:text-white">Inquire for Regular Mode</button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {regularColleges.map((college) => (
            <article key={college.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slatebg shadow-card transition hover:shadow-cardHover">
              <div className="h-3 bg-navy" />
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white font-heading text-sm font-extrabold text-navy">RGC</span>
                  <span className="rounded-full bg-navy/10 px-2.5 py-1 text-[11px] font-semibold text-navy">Regular Mode</span>
                </div>
                <h2 className="mb-1 font-heading text-lg font-bold leading-snug text-navy">{college.name}</h2>
                <p className="mb-3 text-xs font-medium text-crimson">{college.tagline}</p>
                <p className="mb-4 flex-1 text-sm text-slate-600">{college.intro}</p>
                <div className="mb-5 flex flex-wrap gap-1.5">{college.courses.slice(0, 4).map((course) => <span key={course} className="rounded border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700">{course}</span>)}</div>
                <div className="mt-auto flex gap-2">
                  <button type="button" onClick={() => setSelected(college)} className="flex-1 rounded-lg bg-navy py-2.5 text-xs font-bold text-white transition hover:bg-navy-soft">View College Profile</button>
                  <button type="button" onClick={() => openEnquiry('Regular', college.name)} className="rounded-lg border border-crimson px-3.5 py-2.5 text-xs font-bold text-crimson transition hover:bg-crimson hover:text-white">Inquire</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      {selected && <DetailModal title={selected.name} onClose={() => setSelected(null)}>
        <div className="space-y-4 text-sm">
          <div className="rounded-xl border border-slate-200 bg-slatebg p-4"><h3 className="mb-1 text-xs font-bold uppercase text-crimson">About Institution</h3><p className="text-slate-700">{selected.intro}</p></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-4"><h3 className="mb-2 text-xs font-bold uppercase text-navy">Courses Offered</h3><div className="flex flex-wrap gap-1.5">{selected.courses.map((course) => <span key={course} className="rounded bg-navy/5 px-2 py-0.5 text-xs font-medium text-navy">{course}</span>)}</div></div>
            <div className="rounded-xl border border-slate-200 p-4"><h3 className="mb-2 text-xs font-bold uppercase text-navy">Facilities</h3><ul className="list-inside list-disc space-y-1 text-xs text-slate-600">{selected.facilities.map((facility) => <li key={facility}>{facility}</li>)}</ul></div>
          </div>
          <div className="space-y-1.5 text-xs sm:text-sm"><p><strong className="text-navy">Eligibility:</strong> {selected.eligibility}</p><p><strong className="text-navy">Fee Information:</strong> {selected.fees}</p></div>
          <div className="flex justify-end"><button type="button" onClick={() => { const college = selected; setSelected(null); openEnquiry('Regular', college.name); }} className="rounded-lg bg-crimson px-6 py-2.5 text-sm font-bold text-white">Admission Inquiry</button></div>
        </div>
      </DetailModal>}
    </section>
  );
}
