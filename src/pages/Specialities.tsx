import { motion } from 'framer-motion';
import { Heart, Brain, Bone, Baby, Stethoscope, Eye, Activity, Scissors, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const specialities = [
  {
    id: 'cardiology',
    title: 'Cardiology',
    description: 'Comprehensive heart care including diagnostics, interventional procedures, and rehabilitation. Our expert cardiologists use the latest technology to treat a wide range of heart conditions.',
    icon: Heart,
    color: 'bg-red-100 text-red-600 border-red-200',
    features: ['ECG & Echocardiography', 'Angiography & Angioplasty', 'Pacemaker Implantation', 'Heart Failure Clinic']
  },
  {
    id: 'neurology',
    title: 'Neurology & Neurosurgery',
    description: 'Expert treatment for neurological disorders affecting the brain, spinal cord, and nerves. We provide advanced care for stroke, epilepsy, and complex neurosurgical procedures.',
    icon: Brain,
    color: 'bg-purple-100 text-purple-600 border-purple-200',
    features: ['Stroke Management Unit', 'EEG & EMG Testing', 'Brain & Spine Surgery', 'Headache Clinic']
  },
  {
    id: 'orthopedics',
    title: 'Orthopedics & Joint Replacement',
    description: 'Advanced care for bones, joints, ligaments, tendons, and muscles. Our orthopedic surgeons specialize in joint replacements, sports injuries, and complex trauma.',
    icon: Bone,
    color: 'bg-amber-100 text-amber-600 border-amber-200',
    features: ['Total Knee/Hip Replacement', 'Arthroscopy', 'Spine Surgery', 'Fracture Management']
  },
  {
    id: 'pediatrics',
    title: 'Pediatrics & Neonatology',
    description: 'Compassionate medical care for infants, children, and adolescents. Our pediatricians and neonatologists ensure your child receives the best start in life.',
    icon: Baby,
    color: 'bg-pink-100 text-pink-600 border-pink-200',
    features: ['Level III NICU', 'Vaccination Center', 'Pediatric ICU', 'Child Development Clinic']
  },
  {
    id: 'general-medicine',
    title: 'Internal Medicine',
    description: 'Primary care, preventive health, and management of chronic adult diseases like diabetes, hypertension, and respiratory illnesses.',
    icon: Stethoscope,
    color: 'bg-blue-100 text-blue-600 border-blue-200',
    features: ['Diabetes Management', 'Hypertension Clinic', 'Infectious Diseases', 'Preventive Health Checks']
  },
  {
    id: 'ophthalmology',
    title: 'Ophthalmology',
    description: 'Complete eye care from vision correction to complex surgical procedures. We use advanced microsurgical techniques for precise outcomes.',
    icon: Eye,
    color: 'bg-teal-100 text-teal-600 border-teal-200',
    features: ['Cataract Surgery (Phaco)', 'Glaucoma Treatment', 'Retina Services', 'Computer Vision Syndrome Clinic']
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics & Pathology',
    description: 'State-of-the-art laboratory and imaging services for accurate diagnosis. Quick turnaround times and highly reliable results.',
    icon: Activity,
    color: 'bg-emerald-100 text-emerald-600 border-emerald-200',
    features: ['Digital X-Ray & USG', 'Advanced CT Scan', 'Fully Automated Lab', '24/7 Services']
  },
  {
    id: 'surgery',
    title: 'General & Laparoscopic Surgery',
    description: 'Minimally invasive and traditional surgical procedures by expert surgeons. Focus on faster recovery and minimal scarring.',
    icon: Scissors,
    color: 'bg-indigo-100 text-indigo-600 border-indigo-200',
    features: ['Gallbladder Surgery', 'Hernia Repair', 'Appendectomy', 'Anorectal Surgeries']
  },
];

export default function Specialities() {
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
            <h2 className="text-brand-400 font-bold tracking-[0.2em] uppercase text-xs mb-4">World-Class Expertise</h2>
            <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">Our Specialities</h1>
            <p className="text-slate-300 max-w-3xl mx-auto text-xl leading-relaxed font-medium">
              A commitment to clinical excellence across specialized disciplines, 
              powered by advanced technology and human compassion.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-10">
          {specialities.map((spec, index) => {
            const Icon = spec.icon;
            return (
              <motion.div
                key={spec.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="bg-white rounded-[40px] p-10 border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] transition-all duration-500 group"
              >
                <div className="flex flex-col md:flex-row items-start gap-8">
                  <div className={`w-20 h-20 rounded-3xl flex items-center justify-center shrink-0 border ${spec.color.replace('blue', 'brand').replace('text-red-600', 'text-red-500').replace('text-purple-600', 'text-purple-500').replace('text-amber-600', 'text-amber-500').replace('text-pink-600', 'text-pink-500').replace('text-blue-600', 'text-brand-600').replace('text-teal-600', 'text-teal-500').replace('text-emerald-600', 'text-emerald-500').replace('text-indigo-600', 'text-indigo-500')} group-hover:scale-110 transition-all duration-500 shadow-sm`}>
                    <Icon size={40} />
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-3xl font-black text-slate-950 mb-4 tracking-tight group-hover:text-brand-600 transition-colors">{spec.title}</h3>
                    <p className="text-slate-500 text-lg mb-8 leading-relaxed font-medium">
                      {spec.description}
                    </p>
                    
                    <div className="mb-10 bg-slate-50 p-6 rounded-3xl border border-slate-100 group-hover:border-brand-100 group-hover:bg-brand-50/30 transition-all duration-500">
                      <h4 className="text-[10px] font-black text-brand-600 uppercase tracking-widest mb-4">Department Highlights</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                        {spec.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-3 text-sm text-slate-700 font-bold">
                            <div className="w-1.5 h-1.5 rounded-full bg-brand-400"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link 
                      to={`/appointment?dept=${spec.title}`}
                      className="inline-flex items-center gap-3 text-sm font-black uppercase tracking-widest text-brand-600 hover:gap-5 transition-all duration-300"
                    >
                      Book Consultation <ArrowRight size={20} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
