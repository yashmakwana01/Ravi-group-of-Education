import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CheckCircle2, LoaderCircle, Send, X } from 'lucide-react';
import { submitEnquiry } from '../services/api.js';
import { distanceUniversities, onlineUniversities, regularColleges } from '../services/siteData.js';

const EnquiryContext = createContext(null);
const institutionsByMode = {
  Regular: regularColleges,
  Online: onlineUniversities,
  Distance: distanceUniversities,
};

export function EnquiryProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [initialValues, setInitialValues] = useState({});
  const [notice, setNotice] = useState(null);
  const openEnquiry = useCallback((mode = 'Regular', institution = '', course = '') => {
    setInitialValues({ mode, institution, course });
    setNotice(null);
    setOpen(true);
  }, []);
  const closeEnquiry = useCallback(() => setOpen(false), []);

  return (
    <EnquiryContext.Provider value={{ openEnquiry }}>
      {children}
      {notice && (
        <div role="status" className={`fixed bottom-5 right-5 z-[110] max-w-sm rounded-xl px-4 py-3 text-sm font-medium text-white shadow-lg ${notice.type === 'error' ? 'bg-red-600' : 'bg-emerald-600'}`}>
          {notice.message}
        </div>
      )}
      <PopupForm key={open ? `${initialValues.mode}-${initialValues.institution}-${initialValues.course}` : 'closed'} open={open} initialValues={initialValues} onClose={closeEnquiry} setNotice={setNotice} />
    </EnquiryContext.Provider>
  );
}

export function useEnquiry() {
  const context = useContext(EnquiryContext);
  if (!context) throw new Error('useEnquiry must be used within EnquiryProvider');
  return context;
}

export default function PopupForm({ open, initialValues, onClose, setNotice }) {
  const [mode, setMode] = useState(initialValues.mode || 'Regular');
  const [status, setStatus] = useState({ loading: false, error: '', leadId: '' });
  const institutions = institutionsByMode[mode] || [];

  useEffect(() => {
    if (open) {
      setMode(initialValues.mode || 'Regular');
      setStatus({ loading: false, error: '', leadId: '' });
    }
  }, [open, initialValues]);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (open && event.key === 'Escape' && !status.loading) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose, status.loading]);

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ loading: true, error: '', leadId: '' });
    const form = new FormData(event.currentTarget);
    const payload = {
      name: String(form.get('name') || '').trim(),
      mobile: String(form.get('mobile') || '').trim(),
      email: String(form.get('email') || '').trim(),
      city: String(form.get('city') || '').trim(),
      mode,
      institution: String(form.get('institution') || ''),
      course: String(form.get('course') || '').trim(),
      message: String(form.get('message') || '').trim(),
      consent: form.get('consent') === 'on',
    };
    const whatsappText = [
      'Admission Inquiry - Ravi Group of Education',
      `Name: ${payload.name}`,
      `Mobile: ${payload.mobile}`,
      `Email: ${payload.email}`,
      `City: ${payload.city}`,
      `Education Mode: ${payload.mode}`,
      `Interested University / College: ${payload.institution}`,
      `Interested Course: ${payload.course}`,
      `Message: ${payload.message || 'Not provided'}`,
    ].join('\n');
    const whatsappUrl = `https://wa.me/919978700778?text=${encodeURIComponent(whatsappText)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    try {
      const result = await submitEnquiry(payload);
      setStatus({ loading: false, error: '', leadId: result.leadId });
      setNotice({ type: 'success', message: `Inquiry submitted. Lead ID: ${result.leadId}` });
    } catch (error) {
      setStatus({ loading: false, error: error.message, leadId: '' });
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-navy-dark/70 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget && !status.loading) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="enquiry-title" className="my-8 w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-navy px-6 py-4 text-white">
          <div>
            <h2 id="enquiry-title" className="font-heading text-lg font-bold">Admission Inquiry Form</h2>
            <p className="text-xs text-slate-300">Ravi Group of Education · Admissions Support</p>
          </div>
          <button type="button" onClick={onClose} disabled={status.loading} className="rounded-lg p-1.5 hover:bg-white/15" aria-label="Close enquiry form"><X className="h-5 w-5" /></button>
        </div>
        <div className="p-6">
          {status.leadId ? (
            <div className="space-y-4 py-6 text-center">
              <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-600" />
              <h3 className="font-heading text-2xl font-bold text-navy">Inquiry Submitted Successfully!</h3>
              <p className="mx-auto max-w-md text-sm text-slate-600">Your inquiry has been received by our admissions team. They can follow up using the contact details and communication consent you provided.</p>
              <div className="inline-block rounded-xl bg-navy px-5 py-2.5 font-heading text-lg font-bold tracking-wide text-white">Lead ID: {status.leadId}</div>
              <div><button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-navy">Close</button></div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Student Name *"><input name="name" required maxLength={100} autoComplete="name" placeholder="Full Name" className={inputClass} /></Field>
                <Field label="Mobile Number *"><input name="mobile" required pattern="[0-9]{10}" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" className={inputClass} /></Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Email Address *"><input name="email" required type="email" maxLength={254} autoComplete="email" placeholder="student@example.com" className={inputClass} /></Field>
                <Field label="City *"><input name="city" required maxLength={100} autoComplete="address-level2" placeholder="e.g., Ahmedabad" className={inputClass} /></Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Education Mode *">
                  <select name="mode" required value={mode} onChange={(event) => setMode(event.target.value)} className={selectClass}>
                    <option value="Regular">Regular Admission (Ravi Group of Colleges)</option>
                    <option value="Online">Online Admission (Partner Universities)</option>
                    <option value="Distance">Distance Education (ODL Partners)</option>
                  </select>
                </Field>
                <Field label="Interested University / College *">
                  <select name="institution" required defaultValue={initialValues.institution} className={selectClass}>
                    {institutions.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
                  </select>
                </Field>
              </div>
              <Field label="Interested Course *"><input name="course" required maxLength={120} defaultValue={initialValues.course} placeholder="e.g., MBA, BCA, B.Tech, B.Com" className={inputClass} /></Field>
              <Field label="Inquiry Message"><textarea name="message" rows="2" maxLength={2000} placeholder="Optional query about fees, eligibility, or admission schedule..." className={inputClass} /></Field>
              <label className="flex cursor-pointer items-start gap-2.5 text-xs text-slate-600">
                <input type="checkbox" name="consent" required className="mt-0.5 rounded text-crimson focus:ring-crimson" />
                <span>I agree to receive admission updates through phone and email and, if configured, official WhatsApp communications from Ravi Group of Education.</span>
              </label>
              {status.error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{status.error}</p>}
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={onClose} className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">Cancel</button>
                <button type="submit" disabled={status.loading} className="flex items-center gap-2 rounded-lg bg-crimson px-6 py-2.5 text-sm font-bold text-white shadow transition hover:bg-crimson-dark disabled:cursor-not-allowed disabled:opacity-60">
                  {status.loading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {status.loading ? 'Submitting…' : 'Submit Inquiry'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

const inputClass = 'w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-navy focus:ring-2 focus:ring-navy';
const selectClass = `${inputClass} bg-white`;

function Field({ label, children }) {
  return <label className="block text-xs font-semibold text-navy">{label}<span className="mt-1 block">{children}</span></label>;
}
