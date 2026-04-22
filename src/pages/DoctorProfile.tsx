import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Award, Calendar, MapPin, Phone, Mail, ArrowLeft, CheckCircle2, GraduationCap, Languages } from 'lucide-react';

const doctorsData = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    degree: "MBBS, MD, DM (Cardiology)",
    speciality: "Cardiology",
    experience: "15+ Years",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=800&auto=format&fit=crop",
    availableDays: "Mon - Sat",
    rating: 4.9,
    about: "Dr. Rajesh Kumar is a world-renowned cardiologist with over 15 years of experience in interventional cardiology. He has performed over 5,000 successful procedures and is known for his patient-centric approach and clinical precision.",
    education: ["MBBS - AIIMS, New Delhi", "MD - Cardiology, PGI Chandigarh", "Fellowship in Interventional Cardiology - Mayo Clinic, USA"],
    languages: ["English", "Hindi", "Punjabi"],
    achievements: ["Best Cardiologist Award 2022", "Published 20+ Research Papers", "Member of American College of Cardiology"]
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    degree: "MBBS, MD, DM (Neurology)",
    speciality: "Neurology",
    experience: "12+ Years",
    image: "https://images.unsplash.com/photo-1594824432258-2452243c246b?q=80&w=800&auto=format&fit=crop",
    availableDays: "Mon, Wed, Fri",
    rating: 4.8,
    about: "Dr. Priya Sharma specializes in complex neurological disorders and neuro-rehabilitation. She is a pioneer in stroke management and epilepsy treatment, bringing advanced neurological care to Candela Hospital.",
    education: ["MBBS - Maulana Azad Medical College", "MD - Internal Medicine", "DM - Neurology, NIMHANS"],
    languages: ["English", "Hindi", "Marathi"],
    achievements: ["Stroke Management Excellence Award", "Neurology Research Grant Winner", "Gold Medalist in Neurology"]
  },
  {
    id: 3,
    name: "Dr. Amit Singh",
    degree: "MBBS, MS (Orthopedics)",
    speciality: "Orthopedics",
    experience: "18+ Years",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop",
    availableDays: "Tue - Sat",
    rating: 4.9,
    about: "Dr. Amit Singh is a master of joint replacement and sports medicine. His expertise in minimally invasive orthopedic surgery has helped thousands of patients regain mobility and return to active lifestyles.",
    education: ["MBBS - Grant Medical College", "MS - Orthopedics", "M.Ch - Orthopedics, UK"],
    languages: ["English", "Hindi", "Bengali"],
    achievements: ["Excellence in Joint Replacement", "Sports Medicine Pioneer", "Voted Top Orthopedic Surgeon 2023"]
  }
];

export default function DoctorProfile() {
  const { id } = useParams();
  const doctor = doctorsData.find(doc => doc.id === Number(id));

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h2 className="text-3xl font-black text-slate-950 mb-4">Specialist Not Found</h2>
          <Link to="/doctors" className="text-brand-600 font-bold hover:underline">Return to Medical Team</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-20 bg-slate-50 min-h-screen">
      {/* Premium Header */}
      <div className="relative bg-slate-950 py-24 lg:py-32 overflow-hidden mb-16">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/60 to-transparent"></div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
        <div className="container mx-auto px-4 relative z-10">
          <Link 
            to="/doctors" 
            className="inline-flex items-center gap-2 text-brand-400 font-bold uppercase tracking-widest text-xs mb-8 hover:text-white transition-colors"
          >
            <ArrowLeft size={16} /> Back to Medical Team
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="w-48 h-48 rounded-[40px] overflow-hidden border-4 border-white shadow-2xl relative group">
                <img src={doctor.image} alt={doctor.name} className="w-full h-full object-cover" />
              </div>
              <div className="text-center md:text-left">
                <div className="inline-block px-4 py-2 bg-brand-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest mb-6 shadow-lg shadow-brand-500/20">
                  {doctor.speciality}
                </div>
                <h1 className="text-5xl md:text-6xl font-black text-white mb-4 tracking-tight">{doctor.name}</h1>
                <p className="text-brand-400 text-lg font-bold uppercase tracking-[0.2em]">{doctor.degree}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column: Info Cards */}
          <div className="lg:col-span-2 space-y-12">
            {/* About */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-[40px] p-10 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
            >
              <h2 className="text-3xl font-black text-slate-950 mb-6 tracking-tight">Professional Biography</h2>
              <p className="text-slate-500 text-xl leading-relaxed font-medium">
                {doctor.about}
              </p>
            </motion.section>

            {/* Education & Achievements */}
            <div className="grid md:grid-cols-2 gap-10">
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[40px] p-10 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-brand-50 p-3 rounded-2xl text-brand-600">
                    <GraduationCap size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-950 tracking-tight">Education</h3>
                </div>
                <ul className="space-y-4">
                  {doctor.education.map((item, index) => (
                    <li key={index} className="flex gap-4 items-start text-slate-600 font-bold text-sm">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-2 shrink-0"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.section>

              <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-[40px] p-10 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="bg-brand-50 p-3 rounded-2xl text-brand-600">
                    <Award size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-950 tracking-tight">Achievements</h3>
                </div>
                <ul className="space-y-4">
                  {doctor.achievements.map((item, index) => (
                    <li key={index} className="flex gap-4 items-start text-slate-600 font-bold text-sm">
                      <CheckCircle2 size={18} className="text-brand-500 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.section>
            </div>
          </div>

          {/* Right Column: Sidebar */}
          <div className="space-y-10">
            {/* Appointment Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-slate-950 text-white rounded-[40px] p-10 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-600 rounded-full blur-[80px] opacity-20"></div>
              <div className="relative z-10">
                <h3 className="text-2xl font-black mb-8 tracking-tight">Booking Info</h3>
                <div className="space-y-8 mb-10">
                  <div className="flex items-center gap-5">
                    <div className="bg-brand-600/20 p-3 rounded-xl text-brand-400">
                      <Calendar size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Availability</p>
                      <p className="font-bold">{doctor.availableDays}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="bg-brand-600/20 p-3 rounded-xl text-brand-400">
                      <Star size={20} className="fill-brand-400" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Patient Rating</p>
                      <p className="font-bold text-xl">{doctor.rating} / 5.0</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-5">
                    <div className="bg-brand-600/20 p-3 rounded-xl text-brand-400">
                      <Languages size={20} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Languages</p>
                      <p className="font-bold">{doctor.languages.join(', ')}</p>
                    </div>
                  </div>
                </div>

                <Link 
                  to={`/appointment?doctor=${encodeURIComponent(doctor.name)}`}
                  className="btn-primary w-full py-5 text-center flex items-center justify-center gap-3 text-sm"
                >
                  Secure Slot <CheckCircle2 size={18} />
                </Link>
              </div>
            </motion.div>

            {/* Quick Contact */}
            <div className="bg-white rounded-[40px] p-10 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
              <h3 className="text-xl font-black text-slate-950 mb-6 tracking-tight">Direct Support</h3>
              <div className="space-y-6">
                <a href="tel:+918439642629" className="flex items-center gap-4 group">
                  <div className="bg-slate-50 p-3 rounded-xl text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-all">
                    <Phone size={18} />
                  </div>
                  <span className="font-bold text-slate-600 group-hover:text-slate-950 transition-colors">+91 84396 42629</span>
                </a>
                <div className="flex items-center gap-4 group">
                  <div className="bg-slate-50 p-3 rounded-xl text-slate-400">
                    <MapPin size={18} />
                  </div>
                  <span className="font-bold text-slate-600">Candela Specialist Wing</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
