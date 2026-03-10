import { useLocation, useNavigate } from 'react-router-dom';
import { GraduationCap, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  const navigate = useNavigate();
  const location = useLocation();

  const goToHome = (sectionId?: string) => {
    if (location.pathname === '/') {
      if (!sectionId) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const section = document.getElementById(sectionId);
      if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    if (sectionId) {
      sessionStorage.setItem('home_scroll_target', sectionId);
    } else {
      sessionStorage.setItem('home_scroll_target', '__top__');
    }
    navigate('/');
  };

  return (
    <footer className="mt-16 bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center gap-2 text-white text-xl font-semibold mb-4">
            <span className="grid place-items-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600">
              <GraduationCap className="w-5 h-5" />
            </span>
            EduPulse
          </div>
          <p className="text-sm leading-7 text-slate-400">
            Transforming education through intelligent analytics, performance tracking, and personalized
            learning advisory.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><button type="button" onClick={() => goToHome()} className="hover:text-white">Home</button></li>
            <li><button type="button" onClick={() => goToHome('about')} className="hover:text-white">About</button></li>
            <li><button type="button" onClick={() => goToHome('features')} className="hover:text-white">Features</button></li>
            <li><button type="button" onClick={() => goToHome('contact')} className="hover:text-white">Contact</button></li>
            <li><button type="button" onClick={() => goToHome('privacy')} className="hover:text-white">Privacy Policy</button></li>
          </ul>
        </div>

        <div className="space-y-3 text-sm" id="contact">
          <h3 className="text-white font-semibold mb-4">Contact Information</h3>
          <p className="flex gap-2"><Mail className="w-4 h-4 mt-0.5 text-blue-400" /> support@edupulse.com</p>
          <p className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 text-blue-400" /> +91 98765 43210</p>
          <p className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 text-blue-400" /> Venkatapur, Ghatkesar, Medchal-Malkajgiri district, Hyderabad, Telangana, India. 500 088</p>
          <div id="privacy" className="h-0" />
        </div>
      </div>
      <div className="border-t border-slate-800 py-4 text-center text-sm text-slate-500">
        Copyright {new Date().getFullYear()} EduPulse - Student Performance and Learning Advisory System.
      </div>
    </footer>
  );
}
