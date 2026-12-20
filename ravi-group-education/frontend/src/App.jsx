import { useEffect } from 'react';
import { Route, Routes } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Navbar from './components/Navbar.jsx';
import About from './pages/About.jsx';
import Approvals from './pages/Approvals.jsx';
import Contact from './pages/Contact.jsx';
import Courses from './pages/Courses.jsx';
import DistanceEducation from './pages/DistanceEducation.jsx';
import FAQ from './pages/FAQ.jsx';
import Home from './pages/Home.jsx';
import OnlineUniversities from './pages/OnlineUniversities.jsx';
import Placement from './pages/Placement.jsx';
import RegularColleges from './pages/RegularColleges.jsx';
import Testimonials from './pages/Testimonials.jsx';

function NotFound() {
  return (
    <section className="px-4 py-24 text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-wider text-crimson">404 · Page not found</p>
      <h1 className="font-heading text-3xl font-bold text-navy">We couldn’t find that page.</h1>
      <a className="mt-6 inline-block font-semibold text-crimson hover:underline" href="/">Return to Home</a>
    </section>
  );
}

const pageTitles = {
  '/': 'Ravi Group of Education | Regular, Online & Distance Admissions',
  '/about': 'About Us | Ravi Group of Education',
  '/approvals': 'Approvals & Recognitions | Ravi Group of Education',
  '/contact': 'Contact | Ravi Group of Education',
  '/courses': 'Courses & Programmes | Ravi Group of Education',
  '/distance-education': 'Distance Education | Ravi Group of Education',
  '/faq': 'FAQs | Ravi Group of Education',
  '/online-universities': 'Online Universities | Ravi Group of Education',
  '/placement': 'Placement & Career Support | Ravi Group of Education',
  '/regular-colleges': 'Regular Colleges | Ravi Group of Education',
  '/testimonials': 'Student Testimonials | Ravi Group of Education',
};

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = pageTitles[pathname] || 'Page Not Found | Ravi Group of Education';
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/approvals" element={<Approvals />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/distance-education" element={<DistanceEducation />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/online-universities" element={<OnlineUniversities />} />
          <Route path="/placement" element={<Placement />} />
          <Route path="/regular-colleges" element={<RegularColleges />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <a
        href="https://wa.me/919978700778?text=Hello%20Ravi%20Group%20of%20Education%2C%20I%20want%20admission%20information."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Ravi Group of Education on WhatsApp"
        className="fixed bottom-5 right-5 z-[90] flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-white shadow-lg transition hover:bg-emerald-600"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
    </div>
  );
}
