import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, Star, Award } from 'lucide-react';
import { Link } from 'react-router-dom';

const doctorsData = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    degree: "MBBS, MD, DM (Cardiology)",
    speciality: "Cardiology",
    experience: "15+ Years",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=400&auto=format&fit=crop",
    availableDays: "Mon - Sat",
    rating: 4.9
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    degree: "MBBS, MD, DM (Neurology)",
    speciality: "Neurology",
    experience: "12+ Years",
    image: "https://images.unsplash.com/photo-1594824432258-2452243c246b?q=80&w=400&auto=format&fit=crop",
    availableDays: "Mon, Wed, Fri",
    rating: 4.8
  },
  {
    id: 3,
    name: "Dr. Amit Singh",
    degree: "MBBS, MS (Orthopedics)",
    speciality: "Orthopedics",
    experience: "18+ Years",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=400&auto=format&fit=crop",
    availableDays: "Tue - Sat",
    rating: 4.9
  }
];

const departments = ["All", "Cardiology", "Neurology", "Orthopedics"];

export default function Doctors() {
  const [activeTab, setActiveTab] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDoctors = doctorsData.filter(doc => {
    const matchesDept = activeTab === "All" || doc.speciality === activeTab;
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.speciality.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDept && matchesSearch;
  });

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
            <h2 className="text-brand-400 font-bold tracking-[0.2em] uppercase text-xs mb-4">Elite Medical Team</h2>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">Our Specialists</h1>
            <p className="text-slate-300 max-w-3xl mx-auto text-xl leading-relaxed font-medium">
              World-renowned experts dedicated to clinical excellence and personalized patient care.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        {/* Filters & Search - Premium Design */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mb-16 bg-white p-6 rounded-[40px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white">
          
          <div className="flex-1 w-full overflow-x-auto pb-4 lg:pb-0 hide-scrollbar">
            <div className="flex gap-3 min-w-max">
              {departments.map(dept => (
                <button
                  key={dept}
                  onClick={() => setActiveTab(dept)}
                  className={`px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                    activeTab === dept 
                      ? 'bg-brand-600 text-white shadow-xl shadow-brand-200 scale-105' 
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-700'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-96 relative group">
            <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none transition-colors group-focus-within:text-brand-600">
              <Search size={20} className="text-slate-400" />
            </div>
            <input 
              type="text" 
              placeholder="Search by name or speciality..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-8 py-4 rounded-full border border-slate-100 bg-slate-50 focus:bg-white focus:ring-4 focus:ring-brand-100 outline-none transition-all text-sm font-bold placeholder:text-slate-400 placeholder:font-medium shadow-inner"
            />
          </div>
        </div>

        {/* Doctors Grid */}
        {filteredDoctors.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredDoctors.map((doctor, index) => (
              <motion.div
                key={doctor.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="bg-white rounded-[40px] overflow-hidden border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] transition-all duration-500 group"
              >
                <div className="aspect-[1/1] overflow-hidden relative">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl flex items-center gap-2 text-sm font-black text-slate-900 shadow-xl">
                    <Star size={16} className="text-brand-500 fill-brand-500" /> {doctor.rating}
                  </div>
                </div>
                
                <div className="p-10 relative">
                  <div className="absolute -top-6 left-10 inline-block px-4 py-2 bg-brand-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-brand-200">
                    {doctor.speciality}
                  </div>
                  
                  <h3 className="text-2xl font-black text-slate-950 mb-2 tracking-tight group-hover:text-brand-600 transition-colors">{doctor.name}</h3>
                  <p className="text-brand-600 text-xs font-bold uppercase tracking-widest mb-6">{doctor.degree}</p>
                  
                  <div className="space-y-4 mb-10 bg-slate-50 p-6 rounded-3xl border border-slate-100 group-hover:bg-brand-50/30 group-hover:border-brand-100 transition-all duration-500">
                    <div className="flex items-center gap-4 text-sm text-slate-700 font-bold">
                      <Award size={18} className="text-brand-500" />
                      <span>{doctor.experience} Clinical Practice</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-700 font-bold">
                      <Calendar size={18} className="text-brand-500" />
                      <span>{doctor.availableDays}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-slate-700 font-bold">
                      <MapPin size={18} className="text-brand-500" />
                      <span>CANDELA Specialist Wing</span>
                    </div>
                  </div>
                  
                  <Link 
                    to={`/doctors/${doctor.id}`}
                    className="btn-primary w-full py-4 text-sm"
                  >
                    View Full Profile
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-white rounded-[60px] border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <div className="w-24 h-24 bg-slate-50 text-slate-300 rounded-full flex items-center justify-center mx-auto mb-8 border border-slate-100">
              <Search size={40} />
            </div>
            <h3 className="text-3xl font-black text-slate-950 mb-4 tracking-tight">Expert Not Found</h3>
            <p className="text-slate-500 text-lg mb-10 font-medium">We couldn't find any specialist matching your current criteria.</p>
            <button 
              onClick={() => {setSearchTerm(""); setActiveTab("All");}}
              className="text-brand-600 font-black uppercase tracking-widest text-sm hover:gap-3 transition-all flex items-center justify-center mx-auto gap-2"
            >
              Reset Filters <span className="text-xl">↺</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
