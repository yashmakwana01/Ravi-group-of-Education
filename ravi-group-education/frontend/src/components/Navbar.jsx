import { useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, BookOpen, BriefcaseBusiness, Building2, ChevronDown, CreditCard, Facebook, Instagram, Linkedin, Laptop, Menu, X } from 'lucide-react';
import { useEnquiry } from './PopupForm.jsx';
import WhatsAppIcon from './WhatsAppIcon.jsx';

const admissionLinks = [
  { to: '/regular-colleges', label: 'Regular Admission', detail: 'Ravi Group of Colleges', Icon: Building2 },
  { to: '/online-universities', label: 'Online Admission', detail: 'Online Partner Universities', Icon: Laptop },
  { to: '/distance-education', label: 'Distance Education', detail: 'Distance Education Partners', Icon: BookOpen },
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
  const navRef = useRef(null);
  const glideRef = useRef(null);

  function moveGlide(event) {
    const item = event.target instanceof Element ? event.target.closest('.main-nav-link') : null;
    const nav = navRef.current;
    const glide = glideRef.current;
    if (!item || !nav || !glide || !nav.contains(item)) return;
    const navBounds = nav.getBoundingClientRect();
    const itemBounds = item.getBoundingClientRect();
    glide.style.width = `${itemBounds.width}px`;
    glide.style.height = `${itemBounds.height}px`;
    glide.style.transform = `translate3d(${itemBounds.left - navBounds.left}px, ${itemBounds.top - navBounds.top}px, 0)`;
    glide.dataset.visible = '';
  }

  function hideGlide(event) {
    const glide = glideRef.current;
    if (!glide || event.currentTarget.matches(':hover')) return;
    delete glide.dataset.visible;
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-[0_4px_16px_rgba(11,37,69,0.08)] md:top-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[112px] items-center justify-between">
          <Link to="/" className="group flex shrink-0 items-center gap-3.5" aria-label="Ravi Group of Education home">
            <img src="/images/ravi-group-logo.webp" alt="Ravi Group of Education" className="h-[108px] w-[108px] shrink-0 object-contain" />
            <span className="border-l border-[#D8B44A] py-2 pl-4">
              <span className="block font-heading text-xl font-extrabold leading-[1.05] tracking-tight text-navy sm:text-2xl">RAVI GROUP</span>
              <span className="mt-1 block text-xs font-bold uppercase tracking-[0.18em] text-crimson">OF EDUCATION</span>
            </span>
          </Link>

          <nav
            ref={navRef}
            onPointerOver={moveGlide}
            onFocus={moveGlide}
            onPointerLeave={(event) => {
              if (!event.currentTarget.contains(document.activeElement)) delete glideRef.current?.dataset.visible;
            }}
            onBlur={hideGlide}
            className="relative hidden h-full items-center gap-1 text-[13px] font-semibold text-navy xl:flex"
            aria-label="Main navigation"
          >
            <span ref={glideRef} aria-hidden="true" className="nav-glide-pill" />
            <ActiveLink to="/" end className="main-nav-link">Home</ActiveLink>
            <ActiveLink to="/about" className="main-nav-link">About Us</ActiveLink>
            <Dropdown label="Academics" items={[
              { to: '/approvals', label: 'Approvals & Recognitions', detail: 'Institutional and regulatory credentials' },
              { to: '/courses', label: 'Academic Courses', detail: 'Regular, Online and Distance programmes' },
              { to: '/placement', label: 'Placement & Career', detail: 'Career readiness and student support' },
            ]} />
            <Dropdown label="Admissions" items={admissionLinks.map(({ to, label, detail }) => ({ to, label, detail }))} />
            <Dropdown label="Universities" items={[
              { to: '/online-universities', label: 'Online Universities', detail: 'Partner online university programmes' },
              { to: '/distance-education', label: 'Distance Education', detail: 'UGC-DEB recognized ODL partners' },
            ]} />
            <ActiveLink to="/courses" className="main-nav-link">Courses</ActiveLink>
            <ActiveLink to="/placement" className="main-nav-link">Placement</ActiveLink>
            <button type="button" onClick={openEnquiry} className="ml-2 flex items-center gap-1.5 rounded-md bg-[#B51F1F] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-crimson">
              Apply Now <ArrowRight className="h-4 w-4" />
            </button>
          </nav>

          <div className="flex items-center gap-2 xl:hidden">
            <button type="button" onClick={openEnquiry} className="rounded-md bg-[#B51F1F] px-3 py-2 text-xs font-bold text-white hover:bg-crimson">Apply</button>
            <button type="button" onClick={() => setMobileOpen((open) => !open)} className="rounded-lg p-2 text-navy hover:bg-slate-100" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen}>
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <nav className="max-h-[calc(100vh-112px)] overflow-y-auto border-t border-slate-200 bg-white px-4 py-4 shadow-lg xl:hidden" aria-label="Mobile navigation">
          <div className="mb-3 grid grid-cols-2 gap-1 rounded-xl bg-navy-dark p-2 text-xs text-white sm:grid-cols-3">
            <span className="mobile-utility-link"><CreditCard className="h-4 w-4" />Online Payment</span>
            <Link to="/placement" onClick={() => setMobileOpen(false)} className="mobile-utility-link"><BriefcaseBusiness className="h-4 w-4" />Career</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className="mobile-utility-link"><PhoneIcon />Contact Us</Link>
          </div>
          <ActiveLink to="/" end onClick={() => setMobileOpen(false)} className="mobile-nav-link">Home</ActiveLink>
          <ActiveLink to="/about" onClick={() => setMobileOpen(false)} className="mobile-nav-link">About Us</ActiveLink>
          <div className="px-3 py-2">
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Academics</div>
            <div className="space-y-2 border-l-2 border-crimson pl-3">
              <Link to="/approvals" onClick={() => setMobileOpen(false)} className="mobile-sub-link">Approvals & Recognitions</Link>
              <Link to="/courses" onClick={() => setMobileOpen(false)} className="mobile-sub-link">Academic Courses</Link>
            </div>
          </div>
          <div className="px-3 py-2">
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Admissions</div>
            <div className="space-y-2 border-l-2 border-[#D8B44A] pl-3">
              {admissionLinks.map((link) => <Link key={link.to} to={link.to} onClick={() => setMobileOpen(false)} className="mobile-sub-link">{link.label}</Link>)}
            </div>
          </div>
          <div className="px-3 py-2">
            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Universities</div>
            <div className="space-y-2 border-l-2 border-navy pl-3">
              <Link to="/online-universities" onClick={() => setMobileOpen(false)} className="mobile-sub-link">Online Universities</Link>
              <Link to="/distance-education" onClick={() => setMobileOpen(false)} className="mobile-sub-link">Distance Education</Link>
            </div>
          </div>
          <ActiveLink to="/courses" onClick={() => setMobileOpen(false)} className="mobile-nav-link">Courses</ActiveLink>
          <ActiveLink to="/placement" onClick={() => setMobileOpen(false)} className="mobile-nav-link">Placement</ActiveLink>
          <button type="button" onClick={() => { setMobileOpen(false); openEnquiry(); }} className="mt-3 w-full rounded-lg bg-[#B51F1F] py-3 text-sm font-bold text-white hover:bg-crimson">Apply Now — Admission Inquiry</button>
          <div className="mt-2 flex items-center justify-center gap-2 py-2.5">
            <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-9 w-9 items-center justify-center rounded-md bg-crimson text-white hover:bg-crimson-dark"><Facebook className="h-4 w-4" /></a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-9 w-9 items-center justify-center rounded-md bg-crimson text-white hover:bg-crimson-dark"><Instagram className="h-4 w-4" /></a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-9 w-9 items-center justify-center rounded-md bg-crimson text-white hover:bg-crimson-dark"><Linkedin className="h-4 w-4" /></a>
            <a href="https://wa.me/919978700778" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-md bg-crimson text-white hover:bg-crimson-dark"><WhatsAppIcon /></a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Dropdown({ label, items }) {
  return (
    <div className="nav-dropdown relative flex h-full items-center">
      <button type="button" className="main-nav-link flex items-center gap-1" aria-haspopup="true">
        {label} <ChevronDown className="h-3.5 w-3.5" />
      </button>
      <div className="nav-dropdown-menu absolute left-0 top-[calc(100%-12px)] w-72 rounded-lg border border-slate-100 bg-white p-2 shadow-xl">
        {items.map(({ to, label: itemLabel, detail }) => (
          <Link key={to} to={to} className="block rounded-lg px-3 py-3 transition hover:bg-slate-50">
            <span className="block text-sm font-bold text-navy">{itemLabel}</span>
            <span className="mt-0.5 block text-xs font-normal text-slate-500">{detail}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

function PhoneIcon() {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L8 9.75a16 16 0 0 0 6 6l1.29-1.29a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92z" /></svg>;
}
