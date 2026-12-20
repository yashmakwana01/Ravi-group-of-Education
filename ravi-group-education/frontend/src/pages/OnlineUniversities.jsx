import { useEnquiry } from '../components/PopupForm.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { onlineUniversities } from '../services/siteData.js';
import { Laptop } from 'lucide-react';

export default function OnlineUniversities() {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="border-t border-slate-200 bg-slatebg py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading eyebrow="Online Admission" title="Online Partner Universities" description="Independently managed online degree partner profiles. Only programmes with applicable current regulatory entitlements are displayed." />
          <button type="button" onClick={() => openEnquiry('Online')} className="shrink-0 rounded-lg bg-crimson px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-crimson-dark">Apply for Online Mode</button>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {onlineUniversities.map((university) => (
            <article key={university.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-card transition hover:shadow-cardHover">
              <div className="mb-4 flex items-start justify-between gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-crimson/10 text-crimson"><Laptop className="h-6 w-6" /></span>
                <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">{university.approvals}</span>
              </div>
              <h2 className="mb-2 font-heading text-lg font-bold text-navy">{university.name}</h2>
              <p className="mb-4 flex-1 text-sm text-slate-600">{university.intro}</p>
              <div className="mb-5 space-y-1.5 rounded-xl border border-slate-100 bg-slatebg p-3.5 text-xs text-slate-700">
                <p><strong className="text-navy">Programmes:</strong> {university.programmes.join(', ')}</p>
                <p><strong className="text-navy">Indicative Fee:</strong> {university.fees}</p>
                <p><strong className="text-navy">Eligibility:</strong> {university.eligibility}</p>
              </div>
              <button type="button" onClick={() => openEnquiry('Online', university.name)} className="w-full rounded-lg bg-crimson py-2.5 text-xs font-bold text-white transition hover:bg-crimson-dark">Apply Now — Online Mode</button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
