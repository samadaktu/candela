import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle2, ArrowRight } from 'lucide-react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import toast from 'react-hot-toast';
import { useSearchParams } from 'react-router-dom';

const departments = [
  "Cardiology",
  "Neurology",
  "Orthopedics",
  "Pediatrics",
  "General Medicine",
  "General Surgery",
  "Ophthalmology",
  "Dental Care"
];

const doctors = [
  "Dr. Rajesh Kumar (Cardiology)",
  "Dr. Priya Sharma (Neurology)",
  "Dr. Amit Singh (Orthopedics)",
  "Dr. Neha Gupta (Pediatrics)",
  "Dr. Vikram Verma (General Medicine)"
];

export default function Appointment() {
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    department: '',
    doctor: '',
    date: new Date(),
    message: ''
  });

  useEffect(() => {
    const doctorParam = searchParams.get('doctor');
    const deptParam = searchParams.get('dept');

    if (doctorParam) {
      // Find matching doctor in list
      const matchedDoctor = doctors.find(d => d.includes(doctorParam));
      if (matchedDoctor) {
        setFormData(prev => ({ ...prev, doctor: matchedDoctor }));
      }
    }
    
    if (deptParam) {
      if (departments.includes(deptParam)) {
        setFormData(prev => ({ ...prev, department: deptParam }));
      }
    }
  }, [searchParams]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleDateChange = (date: Date | null) => {
    if (date) {
      setFormData(prev => ({ ...prev, date }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      toast.success('Appointment request sent successfully!');
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSuccess(false);
        setFormData({
          name: '',
          phone: '',
          email: '',
          department: '',
          doctor: '',
          date: new Date(),
          message: ''
        });
      }, 3000);
    }, 1500);
  };

  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="relative bg-slate-950 py-24 lg:py-32 overflow-hidden mb-16">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/60 to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-brand-400 font-bold tracking-[0.2em] uppercase text-xs mb-4">Patient Services</h2>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">Book Appointment</h1>
            <p className="text-slate-300 max-w-3xl mx-auto text-xl leading-relaxed font-medium">
              Secure your consultation with our elite medical team. 
              We prioritize your health with seamless scheduling.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-5xl mx-auto bg-white rounded-[60px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col md:flex-row border border-white">
          
          {/* Info Sidebar - Premium Dark */}
          <div className="bg-slate-950 text-white p-12 md:w-1/3 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-600 rounded-full blur-[80px] opacity-20"></div>
            <div className="relative z-10">
              <h3 className="text-2xl font-black mb-10 tracking-tight">Connect With Us</h3>
              <div className="space-y-10">
                <div className="flex items-start gap-5 group">
                  <div className="bg-brand-600/10 p-4 rounded-2xl text-brand-400 border border-brand-600/20 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                    <Phone size={22} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Emergency 24/7</p>
                    <p className="text-lg font-black tracking-tight">+91 84396 42629</p>
                  </div>
                </div>
                <div className="flex items-start gap-5 group">
                  <div className="bg-brand-600/10 p-4 rounded-2xl text-brand-400 border border-brand-600/20 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                    <Mail size={22} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Email Inquiry</p>
                    <p className="text-sm font-bold tracking-tight">care@candelahospital.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-5 group">
                  <div className="bg-brand-600/10 p-4 rounded-2xl text-brand-400 border border-brand-600/20 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                    <Clock size={22} />
                  </div>
                  <div>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mb-1">Clinical Hours</p>
                    <p className="text-sm font-bold tracking-tight mb-1">Mon-Sat: 09:00 - 20:00</p>
                    <p className="text-xs text-brand-400 font-bold">Emergency: Always Open</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-20 pt-10 border-t border-slate-900 relative z-10">
              <p className="text-xs text-slate-500 font-bold leading-relaxed uppercase tracking-widest">
                * For acute medical emergencies, please proceed directly to our trauma center or call the emergency line.
              </p>
            </div>
          </div>

          {/* Form Area - Clean & Modern */}
          <div className="p-10 md:p-16 md:w-2/3">
            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-20"
              >
                <div className="w-24 h-24 bg-brand-50 text-brand-600 rounded-[40px] flex items-center justify-center mb-8 border border-brand-100 shadow-xl shadow-brand-200/20">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="text-4xl font-black text-slate-950 mb-4 tracking-tight">Request Confirmed</h3>
                <p className="text-slate-500 text-lg mb-10 max-w-sm mx-auto font-medium">
                  Our patient relations team will reach out to you within 30 minutes to finalize your slot.
                </p>
                <button 
                  onClick={() => setIsSuccess(false)}
                  className="btn-secondary px-10 py-4"
                >
                  Schedule Another
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Name */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <User size={14} className="text-brand-600" /> Full Name
                    </label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Johnathan Smith"
                      className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-brand-50 focus:border-brand-200 outline-none transition-all font-bold placeholder:font-medium placeholder:text-slate-300"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Mail size={14} className="text-brand-600" /> Email Address
                    </label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-brand-50 focus:border-brand-200 outline-none transition-all font-bold placeholder:font-medium placeholder:text-slate-300"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Phone */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Phone size={14} className="text-brand-600" /> Phone Number
                    </label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000"
                      className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-brand-50 focus:border-brand-200 outline-none transition-all font-bold placeholder:font-medium placeholder:text-slate-300"
                    />
                  </div>

                  {/* Department */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Medical Department</label>
                    <select 
                      name="department"
                      required
                      value={formData.department}
                      onChange={handleChange}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-brand-50 focus:border-brand-200 outline-none transition-all appearance-none font-bold cursor-pointer"
                    >
                      <option value="">Select Department</option>
                      {departments.map(dept => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {/* Doctor */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Preferred Specialist</label>
                    <select 
                      name="doctor"
                      value={formData.doctor}
                      onChange={handleChange}
                      className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-brand-50 focus:border-brand-200 outline-none transition-all appearance-none font-bold cursor-pointer"
                    >
                      <option value="">Any Available Specialist</option>
                      {doctors.map(doc => (
                        <option key={doc} value={doc}>{doc}</option>
                      ))}
                    </select>
                  </div>

                  {/* Date Picker */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <Calendar size={14} className="text-brand-600" /> Consultation Date
                    </label>
                    <div className="w-full">
                      <DatePicker 
                        selected={formData.date} 
                        onChange={handleDateChange} 
                        minDate={new Date()}
                        dateFormat="MMMM d, yyyy"
                        className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-brand-50 focus:border-brand-200 outline-none transition-all font-bold cursor-pointer"
                        wrapperClassName="w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                    <FileText size={14} className="text-brand-600" /> Clinical Notes
                  </label>
                  <textarea 
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Briefly describe your symptoms or reason for visit..."
                    className="w-full px-6 py-4 rounded-2xl border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-brand-50 focus:border-brand-200 outline-none transition-all resize-none font-bold placeholder:font-medium placeholder:text-slate-300"
                  ></textarea>
                </div>

                {/* Submit */}
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="btn-primary w-full py-5 text-xl tracking-tight shadow-2xl shadow-brand-500/20 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-4 group"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Initializing Request...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Appointment Request</span>
                      <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
