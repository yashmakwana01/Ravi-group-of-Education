import { Link } from 'react-router-dom';
import { BriefcaseBusiness, CreditCard, Facebook, Instagram, Linkedin, Phone } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon.jsx';

export default function Header() {
  return (
    <header className="sticky top-0 z-[60] hidden h-10 bg-navy-dark text-[11px] text-white md:block">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <nav className="ml-auto flex h-full items-center" aria-label="Utility navigation">
          <span className="utility-link cursor-default"><CreditCard className="h-3.5 w-3.5" />Online Payment</span>
          <Link to="/placement" className="utility-link"><BriefcaseBusiness className="h-3.5 w-3.5" />Career</Link>
          <Link to="/contact" className="utility-link"><Phone className="h-3.5 w-3.5" />Contact Us</Link>
        </nav>
        <div className="ml-3 flex h-full shrink-0 items-center gap-2 px-2">
          <a href="https://www.facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-8 w-8 items-center justify-center rounded-md bg-crimson text-white transition hover:bg-crimson-dark"><Facebook className="h-4 w-4" /></a>
          <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex h-8 w-8 items-center justify-center rounded-md bg-crimson text-white transition hover:bg-crimson-dark"><Instagram className="h-4 w-4" /></a>
          <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-8 w-8 items-center justify-center rounded-md bg-crimson text-white transition hover:bg-crimson-dark"><Linkedin className="h-4 w-4" /></a>
          <a href="https://wa.me/919978700778" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex h-8 w-8 items-center justify-center rounded-md bg-crimson text-white transition hover:bg-crimson-dark"><WhatsAppIcon /></a>
        </div>
      </div>
    </header>
  );
}
