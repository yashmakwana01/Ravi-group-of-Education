import { useEnquiry } from '../components/PopupForm.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { approvals } from '../services/siteData.js';

export default function Approvals() {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow="Credibility & Compliance" title="Approvals & Recognitions" centered description={<>We clearly distinguish <strong>Ravi Group of Education&apos;s</strong> own institutional credentials from our <strong>Partner Universities&apos;</strong> regulatory approvals and Online/ODL entitlements.</>} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {approvals.map((item) => {
            const partner = item.category.includes('Partner');
            return (
              <article key={item.id} className="flex flex-col rounded-2xl border border-slate-200 bg-slatebg p-6">
                <span className={`mb-3 self-start rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${partner ? 'bg-crimson/10 text-crimson' : 'bg-navy text-white'}`}>{item.category}</span>
                <h2 className="mb-2 font-heading text-lg font-bold text-navy">{item.title}</h2>
                <p className="mb-4 flex-1 text-sm text-slate-600">{item.desc}</p>
                <button type="button" onClick={() => openEnquiry('Regular', '', `Request: ${item.title}`)} className="inline-flex items-center gap-2 text-left text-xs font-bold text-navy transition hover:text-crimson">Request verification document</button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
