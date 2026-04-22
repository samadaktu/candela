import { motion } from 'framer-motion';
import { Target, Eye, Award, Users, Shield, Heart, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="pt-8 pb-20 bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-slate-900 text-white py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/images/hospital-exterior.jpg" alt="Hospital" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-transparent"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">About Candela Hospital</h1>
            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              A legacy of healing, a commitment to care. We are Aligarh's premier multispeciality hospital dedicated to providing world-class healthcare accessible to all.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full flex items-center gap-2">
                <Award className="text-blue-400" size={20} />
                <span className="font-medium">15+ Years Experience</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-3 rounded-full flex items-center gap-2">
                <Users className="text-blue-400" size={20} />
                <span className="font-medium">50+ Expert Doctors</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-blue-600 font-semibold tracking-wider uppercase text-sm">Our Story</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900">Setting New Standards in Healthcare</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              Founded with a vision to bring advanced medical care to Aligarh, Candela Multispeciality Hospital has grown into a trusted healthcare institution. Located conveniently on Delhi Bypass Road, we serve thousands of patients every year with dedication and compassion.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Our state-of-the-art facility is equipped with modern diagnostic and therapeutic technology, backed by a team of highly qualified medical professionals. We believe in a patient-first approach, ensuring that every individual receives personalized care tailored to their specific needs.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-4 pt-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-blue-600 shrink-0 mt-1" size={20} />
                <span className="text-slate-700 font-medium">Advanced ICU & NICU</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-blue-600 shrink-0 mt-1" size={20} />
                <span className="text-slate-700 font-medium">Modular Operation Theaters</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-blue-600 shrink-0 mt-1" size={20} />
                <span className="text-slate-700 font-medium">24/7 Pharmacy & Blood Bank</span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-blue-600 shrink-0 mt-1" size={20} />
                <span className="text-slate-700 font-medium">Comprehensive Diagnostics</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            <img src="/images/medical-equipment.jpg" alt="Medical Equipment" className="rounded-2xl w-full h-64 object-cover shadow-lg translate-y-8" />
            <img src="/images/consultation.jpg" alt="Doctor Consultation" className="rounded-2xl w-full h-64 object-cover shadow-lg" />
          </motion.div>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-xl transition-shadow">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Target size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed">
              To provide accessible, affordable, and high-quality healthcare services to our community. We strive to improve the health and well-being of our patients through clinical excellence, advanced technology, and compassionate care.
            </p>
          </div>

          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden group hover:shadow-xl transition-shadow">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
              <Eye size={32} />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed">
              To be the most trusted healthcare destination in the region, recognized for excellence in patient care, medical innovation, and setting the highest standards of ethical medical practice.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Core Values</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">The principles that guide our actions and define our culture.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-8 rounded-2xl text-center border border-slate-100">
            <Heart className="w-12 h-12 text-red-500 mx-auto mb-4" />
            <h4 className="text-xl font-bold text-slate-900 mb-2">Compassion</h4>
            <p className="text-slate-600 text-sm">We treat every patient with empathy, kindness, and respect, understanding their emotional and physical needs.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl text-center border border-slate-100">
            <Award className="w-12 h-12 text-blue-500 mx-auto mb-4" />
            <h4 className="text-xl font-bold text-slate-900 mb-2">Excellence</h4>
            <p className="text-slate-600 text-sm">We are committed to delivering the highest standards of medical care and continuously improving our services.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl text-center border border-slate-100">
            <Shield className="w-12 h-12 text-green-500 mx-auto mb-4" />
            <h4 className="text-xl font-bold text-slate-900 mb-2">Integrity</h4>
            <p className="text-slate-600 text-sm">We uphold the highest ethical standards, ensuring transparency, honesty, and trust in all our interactions.</p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-blue-600 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">Experience the Candela Difference</h2>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8 relative z-10">
            Trust your health with Aligarh's leading medical experts. Book an appointment today.
          </p>
          <Link 
            to="/appointment" 
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors shadow-lg relative z-10"
          >
            Book Appointment Now
          </Link>
        </div>
      </div>
    </div>
  );
}
