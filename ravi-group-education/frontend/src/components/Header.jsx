import { Mail, Phone, Sparkles } from 'lucide-react';
import { contactDetails } from '../services/siteData.js';

export default function Header() {
  return (
    <div className="hidden bg-navy-dark py-2 text-xs text-white sm:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <a className="flex items-center gap-1.5 text-slate-200 hover:text-white" href={`tel:${contactDetails.phone.replace(/[^\d+]/g, '')}`}>
            <Phone className="h-3.5 w-3.5 text-crimson" />{contactDetails.phone}
          </a>
          <a className="flex items-center gap-1.5 text-slate-200 hover:text-white" href={`mailto:${contactDetails.email}`}>
            <Mail className="h-3.5 w-3.5 text-crimson" />{contactDetails.email}
          </a>
        </div>
        <span className="flex items-center gap-1 font-medium text-amber-300"><Sparkles className="h-3.5 w-3.5" />Admissions Open 2026–27</span>
      </div>
    </div>
  );
}
