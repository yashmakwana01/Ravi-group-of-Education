import { useEnquiry } from '../components/PopupForm.jsx';
import { CheckCircle2 } from 'lucide-react';

const support = ['Resume & LinkedIn Building', 'Mock Interview Sessions', 'Industry Guest Lectures', 'Career Counselling Support'];

export default function Placement() {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="border-t border-slate-200 bg-slatebg py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-card sm:p-12 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <span className="inline-flex rounded-full bg-crimson/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-crimson">Career Readiness</span>
            <h1 className="font-heading text-3xl font-bold text-navy">Placement &amp; Career Support Cell</h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">Our dedicated career cell supports students across programmes with structured employability training, mock interviews, soft-skill workshops, and recruiter networking assistance. We focus on holistic career preparation without making unrealistic guarantees.</p>
            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              {support.map((item) => <div key={item} className="flex items-center gap-2.5 text-sm font-medium text-navy"><CheckCircle2 className="h-4 w-4 shrink-0 text-crimson" />{item}</div>)}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <div className="rounded-2xl bg-navy p-5 text-center text-white"><div className="font-heading text-2xl font-extrabold sm:text-3xl">120+</div><div className="mt-1 text-xs text-slate-300">Recruiter Connects</div></div>
            <div className="rounded-2xl border border-slate-200 bg-slatebg p-5 text-center"><div className="font-heading text-2xl font-extrabold text-navy sm:text-3xl">40+</div><div className="mt-1 text-xs text-slate-600">Skill Workshops / Yr</div></div>
            <div className="col-span-2 rounded-2xl bg-slatebg p-5 text-center">
              <h2 className="font-heading text-lg font-bold text-navy">Need Career Guidance?</h2>
              <button type="button" onClick={() => openEnquiry()} className="mt-3 rounded-lg bg-crimson px-5 py-2 text-xs font-bold text-white transition hover:bg-crimson-dark">Book Free Counselling Call</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
