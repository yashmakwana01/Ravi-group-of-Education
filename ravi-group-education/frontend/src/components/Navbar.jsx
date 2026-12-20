import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, BookOpen, Building2, ChevronDown, Laptop, Menu, X } from 'lucide-react';
import { useEnquiry } from './PopupForm.jsx';

const primaryLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/courses', label: 'Courses' },
  { to: '/approvals', label: 'Approvals' },
  { to: '/contact', label: 'Contact' },
];
const admissionLinks = [
  { to: '/regular-colleges', label: 'Regular Admission', detail: 'Ravi Group of Colleges', Icon: Building2 },
  { to: '/online-universities', label: 'Online Admission', detail: 'Online Partner Universities', Icon: Laptop },
  { to: '/distance-education', label: 'Distance Education', detail: 'Distance Education Partners', Icon: BookOpen },
];
const moreLinks = [
  { to: '/placement', label: 'Placement & Career Support' },
  { to: '/testimonials', label: 'Student Testimonials' },
  { to: '/faq', label: 'FAQs' },
];

function ActiveLink({ to, children, ...props }) {
  return (
    <NavLink
      to={to}
      {...props}
      className={({ isActive }) => `transition hover:text-crimson ${isActive ? 'nav-active' : ''} ${props.className || ''}`}
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openEnquiry } = useEnquiry();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          <Link to="/" className="group flex items-center gap-3" aria-label="Ravi Group of Education home">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy shadow-md transition group-hover:bg-navy-soft">
              <img src="/images/brand-mark.svg" alt="" className="h-7 w-7" />
            </span>
            <span>
              <span className="block font-heading text-lg font-extrabold leading-tight tracking-tight text-navy sm:text-xl">Ravi Group</span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-crimson">of Education</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-4 text-sm font-medium text-slate-700 lg:flex" aria-label="Main navigation">
            {primaryLinks.slice(0, 2).map((link) => <ActiveLink key={link.to} to={link.to} end={link.end}>{link.label}</ActiveLink>)}
            <div className="nav-dropdown relative py-2">
              <button type="button" className="flex items-center gap-1 transition hover:text-crimson" aria-haspopup="true">
                Admission <ChevronDown className="h-4 w-4" />
              </button>
              <div className="nav-dropdown-menu absolute left-0 top-full mt-1 w-72 rounded-xl border border-slate-100 bg-white p-2 shadow-xl">
                {admissionLinks.map(({ to, label, detail, Icon }) => (
                  <Link key={to} to={to} className="group flex items-start gap-3 rounded-lg p-3 transition hover:bg-slate-50">
                    <span className="rounded-lg bg-navy/5 p-2 text-navy transition group-hover:bg-navy group-hover:text-white"><Icon className="h-4 w-4" /></span>
                    <span><span className="block text-sm font-semibold text-navy">{label}</span><span className="text-xs text-slate-500">{detail}</span></span>
                  </Link>
                ))}
              </div>
            </div>
            {primaryLinks.slice(2).map((link) => <ActiveLink key={link.to} to={link.to}>{link.label}</ActiveLink>)}
            <div className="nav-dropdown relative py-2">
              <button type="button" className="flex items-center gap-1 transition hover:text-crimson" aria-haspopup="true">
                More <ChevronDown className="h-4 w-4" />
              </button>
              <div className="nav-dropdown-menu absolute right-0 top-full mt-1 w-64 rounded-xl border border-slate-100 bg-white p-2 shadow-xl">
                {moreLinks.map((link) => <Link key={link.to} to={link.to} className="block rounded-lg p-3 transition hover:bg-slate-50">{link.label}</Link>)}
                <button type="button" onClick={openEnquiry} className="w-full rounded-lg p-3 text-left transition hover:bg-slate-50">Admission Inquiry</button>
              </div>
            </div>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <button type="button" onClick={openEnquiry} className="flex items-center gap-1.5 rounded-lg bg-crimson px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-crimson/20 transition hover:bg-crimson-dark">
              Apply Now <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <button type="button" onClick={openEnquiry} className="rounded-lg bg-crimson px-3 py-1.5 text-xs font-semibold text-white">Apply</button>
            <button type="button" onClick={() => setMobileOpen((open) => !open)} className="rounded-lg p-2 text-navy hover:bg-slate-100" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav className="space-y-2 border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden" aria-label="Mobile navigation">
          {primaryLinks.slice(0, 2).map((link) => <ActiveLink key={link.to} to={link.to} end={link.end} onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-medium text-navy hover:bg-slate-50">{link.label}</ActiveLink>)}
          <div className="px-3 py-2">
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Admission Modes</div>
            <div className="space-y-2 border-l-2 border-crimson pl-3">
              {admissionLinks.map((link) => <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-crimson">{link.label} ({link.detail})</Link>)}
            </div>
          </div>
          {[...primaryLinks.slice(2), ...moreLinks].map((link) => <ActiveLink key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-medium text-navy hover:bg-slate-50">{link.label}</ActiveLink>)}
          <button type="button" onClick={() => { setMobileOpen(false); openEnquiry(); }} className="w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-navy hover:bg-slate-50">Admission Inquiry</button>
          <button type="button" onClick={() => { setMobileOpen(false); openEnquiry(); }} className="w-full rounded-lg bg-crimson py-2.5 text-sm font-semibold text-white">Apply Now — Admission Inquiry</button>
        </nav>
      )}
    </header>
  );
}
