import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useEnquiry } from './PopupForm.jsx';
import DetailModal from './DetailModal.jsx';

const quickLinks = [
  ['/', 'Home'],
  ['/about', 'About Us'],
  ['/approvals', 'Approvals & Recognitions'],
  ['/courses', 'Courses & Programmes'],
  ['/placement', 'Placement & Career Support'],
  ['/testimonials', 'Student Testimonials'],
  ['/faq', 'FAQs'],
  ['/contact', 'Contact Us'],
];
const admissionLinks = [
  ['/regular-colleges', 'Regular Admission (Ravi Group of Colleges)'],
  ['/online-universities', 'Online Partner Universities'],
  ['/distance-education', 'Distance Education Partners'],
];

export default function Footer() {
  const [legal, setLegal] = useState('');
  const { openEnquiry } = useEnquiry();
  return (
    <>
      <footer className="mt-auto bg-navy-dark text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <img src="/images/ravi-group-logo.webp" alt="" className="h-12 w-12 object-contain" />
              <span className="font-heading text-lg font-bold text-white">Ravi Group of Education</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-400 sm:text-sm">A modern education portal offering transparent admission guidance across Regular, Online, and Distance Education pathways.</p>
          </div>
          <div>
            <h2 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">Quick Links</h2>
            <ul className="space-y-2.5 text-sm">{quickLinks.map(([to, label]) => <li key={to}><Link className="transition hover:text-white" to={to} onClick={() => window.scrollTo(0, 0)}>{label}</Link></li>)}</ul>
          </div>
          <div>
            <h2 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">Admission Modes</h2>
            <ul className="space-y-2.5 text-sm">
              {admissionLinks.map(([to, label]) => <li key={to}><Link className="transition hover:text-white" to={to} onClick={() => window.scrollTo(0, 0)}>{label}</Link></li>)}
              <li><button type="button" onClick={openEnquiry} className="font-semibold text-crimson hover:underline">Apply Now</button></li>
            </ul>
          </div>
          <div>
            <h2 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">Portal &amp; Legal</h2>
            <ul className="space-y-2.5 text-sm">
              <li><button type="button" onClick={() => setLegal('privacy')} className="transition hover:text-white">Privacy Policy</button></li>
              <li><button type="button" onClick={() => setLegal('terms')} className="transition hover:text-white">Terms &amp; Conditions</button></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-5">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
            <span>© {new Date().getFullYear()} Ravi Group of Education. All rights reserved.</span>
            <span>Student Admission Support</span>
          </div>
        </div>
      </footer>
      {legal && (
        <DetailModal title={legal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'} onClose={() => setLegal('')}>
          <div className="space-y-3 text-sm leading-relaxed text-slate-600">
            <p>{legal === 'privacy'
              ? 'Ravi Group of Education respects student privacy. Personal information collected via the admission inquiry form is used exclusively for academic counselling, admission processing, and consent-based communications.'
              : 'All partner university details, eligibility requirements, and fee structures displayed on this portal are subject to verification and regulatory guidelines. Admissions are confirmed strictly by the respective institution.'}</p>
            <p className="text-xs text-slate-400">Updated: December 2026 · Ravi Group of Education</p>
          </div>
        </DetailModal>
      )}
    </>
  );
}
