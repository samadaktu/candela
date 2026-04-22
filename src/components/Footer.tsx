import { Link } from 'react-router-dom';
import { HeartPulse, MapPin, Phone, Mail, Clock, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-24 pb-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Brand & About */}
          <div className="space-y-8">
            <Link to="/" className="flex items-center gap-3 text-white group">
              <div className="bg-brand-600 p-2.5 rounded-xl group-hover:scale-110 transition-transform duration-300">
                <HeartPulse size={26} />
              </div>
              <div>
                <h2 className="text-2xl font-black leading-tight tracking-tight">CANDELA</h2>
                <p className="text-[10px] text-brand-500 font-bold tracking-[0.2em] uppercase">Multispeciality Hospital</p>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed font-medium">
              A pioneering healthcare institution in Aligarh, committed to delivering clinical excellence and compassionate care through innovation and dedication.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-slate-500 hover:bg-brand-600 hover:text-white hover:-translate-y-1 transition-all duration-300 border border-slate-800">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-lg font-black mb-8 uppercase tracking-widest text-xs relative">
              Navigation
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-brand-600 rounded-full"></span>
            </h3>
            <ul className="flex flex-col gap-4">
              {['About Us', 'Our Doctors', 'Departments', 'Book Appointment', 'Contact Us'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Departments' ? '/specialities' : `/${item.toLowerCase().replace(' ', '')}`} 
                    className="hover:text-brand-400 transition-colors font-medium flex items-center gap-2 group"
                  >
                    <span className="w-0 h-0.5 bg-brand-400 group-hover:w-3 transition-all"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialities */}
          <div>
            <h3 className="text-white text-lg font-black mb-8 uppercase tracking-widest text-xs relative">
              Excellence
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-brand-600 rounded-full"></span>
            </h3>
            <ul className="flex flex-col gap-4">
              {['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'General Surgery'].map((item) => (
                <li key={item}>
                  <Link to="/specialities" className="hover:text-brand-400 transition-colors font-medium flex items-center gap-2 group">
                    <span className="w-0 h-0.5 bg-brand-400 group-hover:w-3 transition-all"></span>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white text-lg font-black mb-8 uppercase tracking-widest text-xs relative">
              Get In Touch
              <span className="absolute -bottom-2 left-0 w-8 h-1 bg-brand-600 rounded-full"></span>
            </h3>
            <ul className="flex flex-col gap-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <MapPin className="text-brand-500" size={18} />
                </div>
                <span className="text-sm font-medium leading-relaxed">Delhi Bypass Road, opposite Monarch Apartments, near FM Tower, Manjur Garhi, Aligarh, UP 202122</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <Phone className="text-brand-500" size={18} />
                </div>
                <span className="text-sm font-bold">+91 84396 42629</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0">
                  <Clock className="text-brand-500" size={18} />
                </div>
                <div>
                  <p className="text-white text-xs font-black uppercase tracking-widest mb-0.5">Emergency</p>
                  <p className="text-sm font-bold text-brand-400">Available 24 Hours</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-slate-500 font-medium">
            &copy; {new Date().getFullYear()} CANDELA Hospital. Crafted for Excellence.
          </p>
          <div className="flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-500">
            <a href="#" className="hover:text-brand-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
