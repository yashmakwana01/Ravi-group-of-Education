import { useState } from 'react';
import { Clock3, FileText, LoaderCircle, Mail, MapPin, PhoneCall, ShieldCheck } from 'lucide-react';
import { submitContactMessage } from '../services/api.js';
import SectionHeading from '../components/SectionHeading.jsx';
import { useEnquiry } from '../components/PopupForm.jsx';
import { contactDetails } from '../services/siteData.js';

const inputClass = 'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy';

export default function Contact() {
  const [status, setStatus] = useState({ loading: false, error: '', sent: false });
  const { openEnquiry } = useEnquiry();

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ loading: true, error: '', sent: false });
    const form = event.currentTarget;
    const formData = new FormData(form);
    try {
      await submitContactMessage({
        name: String(formData.get('name') || '').trim(),
        email: String(formData.get('email') || '').trim(),
        phone: String(formData.get('phone') || '').trim(),
        message: String(formData.get('message') || '').trim(),
        consent: formData.get('consent') === 'on',
      });
      form.reset();
      setStatus({ loading: false, error: '', sent: true });
    } catch (error) {
      setStatus({ loading: false, error: error.message, sent: false });
    }
  }

  return (
    <section className="border-t border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="space-y-6 lg:col-span-5">
          <SectionHeading eyebrow="Get In Touch" title="Contact Ravi Group of Education" description="Have questions about Regular, Online, or Distance admissions? Reach out to our admissions desk today." />
          <div className="space-y-4">
            <ContactInfo Icon={MapPin} title="Campus & Corporate Office">{contactDetails.address}</ContactInfo>
            <ContactInfo Icon={PhoneCall} title="Admission Helpline"><a href={`tel:${contactDetails.phone.replace(/[^\d+]/g, '')}`}>{contactDetails.phone}</a></ContactInfo>
            <ContactInfo Icon={Mail} title="Official Email"><a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a></ContactInfo>
            <ContactInfo Icon={Clock3} title="Office Hours">{contactDetails.hours}</ContactInfo>
          </div>
        </div>
        <div className="lg:col-span-7">
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-slatebg p-6 shadow-card sm:p-8">
              <h2 className="mb-1 font-heading text-xl font-bold text-navy">Quick Admission Inquiry</h2>
              <p className="mb-6 text-xs text-slate-600 sm:text-sm">Submit your details to generate a Lead ID. WhatsApp notifications require a separately configured provider.</p>
              <button type="button" onClick={() => openEnquiry()} className="flex w-full items-center justify-center gap-2 rounded-xl bg-crimson py-4 text-base font-bold text-white shadow-lg shadow-crimson/20 transition hover:bg-crimson-dark">
                <FileText className="h-5 w-5" />Open Centralized Admission Inquiry Form
              </button>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />Duplicate Lead Protection</span>
                <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5 text-emerald-600" />Lead ID Confirmation</span>
                <span className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />Consent-Based Communication</span>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slatebg p-6 shadow-card sm:p-8">
              <h2 className="mb-1 font-heading text-xl font-bold text-navy">Send Us a Message</h2>
              <p className="mb-6 text-xs text-slate-600 sm:text-sm">Share your question with the admissions desk and our team will get back to you.</p>
              {status.sent ? (
                <div role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-800">Thank you. Your message has been received by our admissions team.</div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label className="text-xs font-semibold text-navy">Your Name *<input name="name" required maxLength={100} autoComplete="name" placeholder="Full name" className={`${inputClass} mt-1`} /></label>
                    <label className="text-xs font-semibold text-navy">Email Address *<input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" className={`${inputClass} mt-1`} /></label>
                  </div>
                  <label className="block text-xs font-semibold text-navy">Mobile Number<input name="phone" type="tel" inputMode="tel" maxLength={20} autoComplete="tel" placeholder="Optional" className={`${inputClass} mt-1`} /></label>
                  <label className="block text-xs font-semibold text-navy">Message *<textarea name="message" required maxLength={2000} rows="4" placeholder="How can we help?" className={`${inputClass} mt-1`} /></label>
                  <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-600"><input name="consent" type="checkbox" required className="mt-0.5 rounded text-crimson focus:ring-crimson" /><span>I agree to be contacted about this message using the details I provided.</span></label>
                  {status.error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{status.error}</p>}
                  <button type="submit" disabled={status.loading} className="flex items-center justify-center gap-2 rounded-lg bg-crimson px-6 py-3 text-sm font-bold text-white transition hover:bg-crimson-dark disabled:opacity-60">
                    {status.loading && <LoaderCircle className="h-4 w-4 animate-spin" />}{status.loading ? 'Sending…' : 'Send Message'}
                  </button>
                </form>
              )}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500">
                <span className="flex items-center gap-1"><ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />Consent-Based Communication</span>
                <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5 text-emerald-600" />Admissions Team Follow-Up</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactInfo({ Icon, title, children }) {
  return (
    <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slatebg p-4">
      <span className="rounded-lg bg-navy p-2.5 text-white"><Icon className="h-5 w-5" /></span>
      <div><h2 className="text-sm font-semibold text-navy">{title}</h2><div className="mt-0.5 text-xs text-slate-600 sm:text-sm">{children}</div></div>
    </div>
  );
}
