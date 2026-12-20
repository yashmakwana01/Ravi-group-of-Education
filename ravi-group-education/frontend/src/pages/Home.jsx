import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight, Briefcase, Building2, ChevronLeft, ChevronRight, Compass, Globe, Laptop, Megaphone, MessageSquare, Send, ShieldCheck, Sparkles, Wallet, BookOpen } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEnquiry } from '../components/PopupForm.jsx';
import { banners } from '../services/siteData.js';

const pathways = [
  { title: 'Regular Admission', label: 'Ravi Group of Colleges', description: 'On-campus, full-time degree and diploma programmes featuring modern laboratories, faculty mentorship, and campus life.', to: '/regular-colleges', link: 'Explore Regular Colleges', Icon: Building2, color: 'bg-navy' },
  { title: 'Online Admission', label: 'Online Partner Universities', description: 'Flexible, digital-first degree programmes ideal for working professionals and students seeking LMS-based interactive learning.', to: '/online-universities', link: 'Explore Online Universities', Icon: Laptop, color: 'bg-crimson' },
  { title: 'Distance Education', label: 'Distance Education Partners', description: 'Open and Distance Learning (ODL) programmes offering self-paced study materials and recognized semester examinations.', to: '/distance-education', link: 'Explore Distance Partners', Icon: BookOpen, color: 'bg-navy-soft' },
];

const advantages = [
  { title: 'Verified Admissions', description: 'Transparent guidance strictly aligned with verified university approvals and entitlements.', Icon: ShieldCheck },
  { title: 'Instant Inquiry Updates', description: 'Your inquiry is sent securely to the admissions team and assigned a unique Lead ID.', Icon: MessageSquare },
  { title: 'Dedicated Counsellors', description: 'One-on-one academic counselling to match your career goals with the right mode and course.', Icon: Compass },
  { title: 'Transparent Fee Structure', description: 'Clear breakdown of semester/annual fees and eligibility before you finalize your admission.', Icon: Wallet },
  { title: 'Flexible Learning Options', description: 'Seamlessly compare Regular campus, Online LMS, and Distance (ODL) education pathways.', Icon: Globe },
  { title: 'Career & Placement Support', description: 'Resume workshops, interview preparation, and industry readiness sessions for students.', Icon: Briefcase },
];

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % banners.length), 6000);
    return () => window.clearInterval(timer);
  }, []);

  const selectSlide = (offset) => setActiveSlide((current) => (current + offset + banners.length) % banners.length);
  const slide = banners[activeSlide];

  return (
    <>
      <section className="relative overflow-hidden bg-navy" aria-label="Featured education programmes">
        <div className="relative h-[520px] w-full sm:h-[580px]">
          {banners.map((item, index) => (
            <div key={item.image} aria-hidden={index !== activeSlide} className={`hero-slide absolute inset-0 ${index === activeSlide ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'}`}>
              <img src={item.image} alt="" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-navy-dark/95 via-navy/80 to-navy/35" />
            </div>
          ))}
          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl space-y-5 text-white">
              <span className="inline-flex items-center gap-2 rounded-full bg-crimson/90 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider shadow"><Sparkles className="h-3.5 w-3.5" />{slide.badge}</span>
              <h1 className="font-heading text-3xl font-extrabold leading-tight sm:text-5xl">{slide.title}</h1>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-lg">{slide.subtitle}</p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link to="/courses" className="flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-navy shadow-lg transition hover:bg-slate-100">Explore Programs <ArrowDownRight className="h-4 w-4" /></Link>
                <button type="button" onClick={() => openEnquiry()} className="flex items-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-crimson-dark">Admission Inquiry <Send className="h-4 w-4" /></button>
              </div>
            </div>
          </div>
        </div>
        <button type="button" onClick={() => selectSlide(-1)} aria-label="Previous slide" className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/30 sm:left-6"><ChevronLeft className="h-5 w-5" /></button>
        <button type="button" onClick={() => selectSlide(1)} aria-label="Next slide" className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition hover:bg-white/30 sm:right-6"><ChevronRight className="h-5 w-5" /></button>
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 gap-2">
          {banners.map((item, index) => <button key={item.image} type="button" aria-label={`Show slide ${index + 1}`} aria-current={index === activeSlide} onClick={() => setActiveSlide(index)} className={`h-2.5 rounded-full transition ${index === activeSlide ? 'w-7 bg-crimson' : 'w-2.5 bg-white/50 hover:bg-white'}`} />)}
        </div>
      </section>

      <section className="relative z-10 bg-crimson py-5 text-white shadow-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:px-6 md:flex-row lg:px-8">
          <div className="flex items-center gap-3 text-center md:text-left">
            <span className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 sm:flex"><Megaphone className="h-5 w-5" /></span>
            <div><h2 className="font-heading text-lg font-bold sm:text-xl">Admissions Open for Academic Session 2026–27</h2><p className="text-xs text-white/90 sm:text-sm">Get instant guidance for Regular, Online &amp; Distance Education programmes.</p></div>
          </div>
          <button type="button" onClick={() => openEnquiry()} className="flex shrink-0 items-center gap-2 rounded-lg bg-white px-6 py-2.5 text-sm font-bold text-navy shadow transition hover:bg-slate-100">Start Admission Inquiry <Send className="h-4 w-4 text-crimson" /></button>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slatebg py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-3 inline-flex rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-navy">Flexible Pathways</span>
            <h2 className="font-heading text-3xl font-bold text-navy sm:text-4xl">Choose Your Education Mode</h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">Every admission mode is managed independently with verified institutional profiles and transparent eligibility criteria.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {pathways.map(({ title, label, description, to, link, Icon, color }) => (
              <article key={title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-card transition hover:shadow-cardHover">
                <div className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl text-white ${color}`}><Icon className="h-6 w-6" /></div>
                <h3 className="mb-2 font-heading text-xl font-bold text-navy">{title}</h3>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-crimson">{label}</p>
                <p className="flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
                <Link to={to} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy transition hover:text-crimson">{link} <ArrowRight className="h-4 w-4" /></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="mb-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-amber-300">Our Advantage</span>
            <h2 className="font-heading text-3xl font-bold sm:text-4xl">Why Choose Ravi Group of Education?</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {advantages.map(({ title, description, Icon }) => (
              <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-crimson"><Icon className="h-5 w-5 text-white" /></div>
                <h3 className="mb-2 font-heading text-lg font-bold">{title}</h3>
                <p className="text-sm text-slate-300">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
