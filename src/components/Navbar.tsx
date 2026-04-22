import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, HeartPulse } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Specialities', path: '/specialities' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/50 py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="bg-brand-600 p-2 rounded-xl text-white shadow-lg shadow-brand-200 group-hover:scale-110 transition-transform duration-300">
              <HeartPulse size={26} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-slate-900 leading-tight tracking-tight">CANDELA</h1>
              <p className="text-[10px] text-brand-600 font-bold tracking-[0.2em] uppercase">Multispeciality Hospital</p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-10">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    className={`text-sm font-semibold tracking-wide transition-all duration-300 hover:text-brand-600 relative group ${location.pathname === link.path ? 'text-brand-600' : 'text-slate-600'}`}
                  >
                    {link.name}
                    <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-600 transition-all duration-300 group-hover:w-full ${location.pathname === link.path ? 'w-full' : ''}`}></span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link 
              to="/appointment" 
              className="btn-primary py-2 px-6 text-sm"
            >
              Book Appointment
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button 
            className="lg:hidden p-2 text-slate-600 hover:text-brand-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <ul className="flex flex-col py-4 px-4 gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path}
                    className={`block py-2 text-base font-medium transition-colors ${location.pathname === link.path ? 'text-brand-600' : 'text-slate-600'}`}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li className="pt-4 mt-2 border-t border-slate-100">
                <Link 
                  to="/appointment" 
                  className="block w-full text-center bg-brand-600 text-white px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-xs shadow-lg shadow-brand-200"
                >
                  Book Appointment
                </Link>
              </li>
              <li className="flex flex-col gap-3 pt-4 pb-2 text-sm text-slate-500">
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-brand-600" />
                  <span className="font-bold">+91 84396 42629</span>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-brand-600 shrink-0 mt-0.5" />
                  <span className="font-medium text-xs">Delhi Bypass Road, Manjur Garhi, Aligarh</span>
                </div>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
