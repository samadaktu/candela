import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, PhoneCall, ShieldPlus, Clock } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative bg-white overflow-hidden pt-10">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-50/50 rounded-bl-[120px] -z-10 hidden lg:block"></div>
      <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-brand-100/40 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-indigo-50/50 rounded-full blur-3xl -z-10"></div>

      <div className="container mx-auto px-4 md:px-6 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content Area */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl relative z-10"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-100 text-brand-700 text-sm font-bold mb-8 shadow-sm">
              <ShieldPlus size={18} className="animate-pulse" />
              <span className="tracking-wide uppercase text-[11px]">Trusted Healthcare Excellence</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 leading-[1.1] mb-8 tracking-tight">
              Advanced Care. <br />
              <span className="text-brand-600 relative inline-block">
                Exceptional Healing.
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-brand-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 25 0, 50 5 T 100 5" fill="none" stroke="currentColor" strokeWidth="8" />
                </svg>
              </span>
            </h1>
            
            <p className="text-xl text-slate-600 mb-10 leading-relaxed font-medium">
              Experience world-class medical expertise and state-of-the-art technology in the heart of Aligarh. Your journey to wellness starts here.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 mb-14">
              <Link 
                to="/appointment" 
                className="btn-primary px-10 py-5 text-lg flex items-center justify-center gap-3"
              >
                <Calendar size={22} />
                Book Appointment
              </Link>
              <a 
                href="tel:+918439642629" 
                className="btn-secondary px-10 py-5 text-lg flex items-center justify-center gap-3"
              >
                <PhoneCall size={22} className="text-brand-600" />
                Emergency 24/7
              </a>
            </div>

            {/* Premium Stats Grid */}
            <div className="grid grid-cols-3 gap-8 py-8 border-t border-slate-100">
              <div className="group cursor-default">
                <h4 className="text-4xl font-black text-slate-950 mb-1 group-hover:text-brand-600 transition-colors">50+</h4>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Specialists</p>
              </div>
              <div className="group cursor-default">
                <h4 className="text-4xl font-black text-slate-950 mb-1 group-hover:text-brand-600 transition-colors">24/7</h4>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Urgent Care</p>
              </div>
              <div className="group cursor-default">
                <h4 className="text-4xl font-black text-slate-950 mb-1 group-hover:text-brand-600 transition-colors">15k+</h4>
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Recoveries</p>
              </div>
            </div>
          </motion.div>

          {/* Visual Area */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="relative"
          >
            {/* Main Image with decorative border */}
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] aspect-[4/5] lg:aspect-auto lg:h-[700px] border-[12px] border-white">
              <img 
                src="/images/doctors-team.jpg" 
                alt="Candela Medical Experts" 
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent"></div>
            </div>

            {/* Decorative Floaties */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>

            {/* High-End Floating Info Card */}
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -bottom-8 -left-8 md:bottom-12 md:-left-12 glass p-8 rounded-3xl shadow-2xl max-w-[280px] z-20 border-white/50"
            >
              <div className="flex items-center gap-5 mb-5">
                <div className="w-14 h-14 bg-brand-600 text-white rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-brand-200">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-900 text-lg">Hospital Hours</h4>
                  <p className="text-[10px] text-brand-600 font-bold uppercase tracking-wider">Always Service Ready</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center border-b border-slate-100 pb-2">
                  <span className="text-sm text-slate-500 font-medium">Daily OPD</span>
                  <span className="text-sm font-bold text-slate-900 italic">9:00 - 20:00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500 font-medium">Emergency</span>
                  <span className="text-sm font-bold text-brand-600 px-2 py-0.5 bg-brand-50 rounded-md">24 HOURS</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
