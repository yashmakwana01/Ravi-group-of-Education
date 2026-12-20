import { Award, Eye, GraduationCap, Layers, Target, Users } from 'lucide-react';
import SectionHeading from '../components/SectionHeading.jsx';

const stats = [
  { value: '12,500+', label: 'Students Counselled', Icon: Users, style: 'bg-navy text-white', icon: 'text-crimson', detail: 'text-slate-300' },
  { value: '50+', label: 'UG, PG & Diploma Programs', Icon: GraduationCap, style: 'bg-slatebg text-navy', icon: 'text-navy', detail: 'text-slate-600' },
  { value: '3 Modes', label: 'Regular, Online & Distance', Icon: Layers, style: 'bg-slatebg text-navy', icon: 'text-crimson', detail: 'text-slate-600' },
  { value: '100%', label: 'Verified Admission Guidance', Icon: Award, style: 'bg-navy-soft text-white', icon: 'text-amber-300', detail: 'text-slate-200' },
];

export default function About() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-5 lg:col-span-6">
          <SectionHeading eyebrow="About Us" title="Empowering Learners Through Trusted, Multi-Modal Education" />
          <p className="leading-relaxed text-slate-600"><strong>Ravi Group of Education</strong> is a dedicated academic ecosystem committed to making quality higher education accessible, transparent, and career-oriented. Through our on-campus institutions under the <em>Ravi Group of Colleges</em> as well as independently curated <em>Online</em> and <em>Distance Education</em> partner universities, we guide students at every stage of their academic journey.</p>
          <div className="grid gap-4 pt-2 sm:grid-cols-2">
            <article className="rounded-xl border border-slate-200 bg-slatebg p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white"><Target className="h-5 w-5" /></div>
              <h2 className="mb-1 font-heading font-bold text-navy">Our Mission</h2>
              <p className="text-xs text-slate-600 sm:text-sm">To deliver student-centric guidance, transparent admission processes, and industry-relevant academic pathways.</p>
            </article>
            <article className="rounded-xl border border-slate-200 bg-slatebg p-5">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-crimson text-white"><Eye className="h-5 w-5" /></div>
              <h2 className="mb-1 font-heading font-bold text-navy">Our Vision</h2>
              <p className="text-xs text-slate-600 sm:text-sm">To be a benchmark education group bridging regular campus learning with flexible online and distance education.</p>
            </article>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-6">
          {stats.map(({ value, label, Icon, style, icon, detail }) => (
            <article key={label} className={`flex flex-col justify-between rounded-2xl p-6 shadow-card ${style}`}>
              <Icon className={`mb-4 h-7 w-7 ${icon}`} />
              <div><div className="font-heading text-3xl font-extrabold sm:text-4xl">{value}</div><div className={`mt-1 text-xs sm:text-sm ${detail}`}>{label}</div></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
