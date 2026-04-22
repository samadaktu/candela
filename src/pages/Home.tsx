import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <>
      <HeroSection />
      
      {/* About Quick Section */}
      <section className="section-padding bg-white relative">
        <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-slate-50 to-transparent"></div>
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="rounded-[40px] overflow-hidden aspect-square max-w-lg mx-auto lg:mx-0 relative shadow-2xl border-8 border-white">
                <img 
                  src="/images/hospital-exterior.jpg" 
                  alt="Candela Hospital Exterior" 
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110"
                />
                <div className="absolute inset-0 bg-brand-900/10 mix-blend-overlay"></div>
              </div>
              <div className="absolute -bottom-10 -right-4 bg-brand-600 text-white p-10 rounded-[40px] shadow-2xl hidden md:block max-w-xs border-4 border-white">
                <h4 className="text-5xl font-black mb-1">15+</h4>
                <p className="font-bold text-brand-100 uppercase tracking-widest text-xs">Years of Clinical Excellence</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-brand-600 font-bold tracking-[0.2em] uppercase text-xs mb-4">About Our Institution</h2>
              <h3 className="text-4xl md:text-5xl font-black text-slate-950 mb-8 leading-tight">
                Your Health Is Our <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-brand-400">Sole Commitment.</span>
              </h3>
              <p className="text-slate-600 text-xl mb-6 leading-relaxed font-medium">
                Located in the heart of Aligarh, Candela Multispeciality Hospital stands as a beacon of hope and healing, combining advanced medicine with human compassion.
              </p>
              <p className="text-slate-500 mb-10 leading-relaxed text-lg">
                Our patient-centric philosophy ensures that every individual receives personalized care in a state-of-the-art facility designed for comfort and rapid recovery.
              </p>

              <div className="grid sm:grid-cols-2 gap-6 mb-12">
                {[
                  'Advanced Robotic Surgery',
                  'World-class Specialists',
                  '24/7 Trauma Response',
                  'Digital Health Records',
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:border-brand-200 transition-colors group">
                    <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center shrink-0 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                      <CheckCircle2 size={18} />
                    </div>
                    <span className="text-slate-800 font-bold text-sm">{item}</span>
                  </div>
                ))}
              </div>

              <Link 
                to="/about" 
                className="inline-flex items-center gap-3 text-brand-600 font-extrabold hover:gap-5 transition-all duration-300 uppercase tracking-widest text-sm"
              >
                Discover Our Heritage <ArrowRight size={20} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <ServicesSection />

      <Testimonials />
      
      <FAQ />

      {/* Premium CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-950">
          <div className="absolute inset-0 bg-gradient-to-br from-brand-900/40 to-transparent"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-30"></div>
        </div>
        
        {/* Animated Orbs */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-600 rounded-full blur-[120px] opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-600 rounded-full blur-[120px] opacity-20 animate-pulse delay-700"></div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-5xl mx-auto rounded-[60px] glass-dark p-12 md:p-20 text-center border-slate-700/50 shadow-2xl">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tight">
              Ready to Prioritize <br />
              <span className="text-brand-400 italic">Your Wellbeing?</span>
            </h2>
            <p className="text-xl text-slate-300 mb-14 max-w-2xl mx-auto leading-relaxed">
              Join thousands of families who trust Candela for their healthcare needs. Professional consultations are just a click away.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8">
              <Link 
                to="/appointment" 
                className="w-full sm:w-auto bg-brand-500 hover:bg-brand-600 text-white px-12 py-6 rounded-full font-black text-xl transition-all shadow-2xl shadow-brand-500/20 hover:-translate-y-1 active:scale-95"
              >
                Secure Appointment
              </Link>
              <a 
                href="tel:+918439642629" 
                className="w-full sm:w-auto flex items-center justify-center gap-4 text-white hover:text-brand-400 transition-colors py-4 px-8 border-2 border-white/10 hover:border-brand-400/50 rounded-full"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                  <Phone size={24} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Emergency Line</p>
                  <p className="text-lg font-black">+91 84396 42629</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
