import { motion } from 'framer-motion';
import { Heart, Brain, Bone, Baby, Stethoscope, Eye, Activity, Scissors } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'cardiology',
    title: 'Cardiology',
    description: 'Comprehensive heart care including diagnostics, interventional procedures, and rehabilitation.',
    icon: Heart,
    color: 'bg-red-100 text-red-600',
  },
  {
    id: 'neurology',
    title: 'Neurology',
    description: 'Expert treatment for neurological disorders affecting the brain, spinal cord, and nerves.',
    icon: Brain,
    color: 'bg-purple-100 text-purple-600',
  },
  {
    id: 'orthopedics',
    title: 'Orthopedics',
    description: 'Advanced care for bones, joints, ligaments, tendons, and muscles.',
    icon: Bone,
    color: 'bg-amber-100 text-amber-600',
  },
  {
    id: 'pediatrics',
    title: 'Pediatrics',
    description: 'Compassionate medical care for infants, children, and adolescents.',
    icon: Baby,
    color: 'bg-pink-100 text-pink-600',
  },
  {
    id: 'general-medicine',
    title: 'General Medicine',
    description: 'Primary care, preventive health, and management of chronic adult diseases.',
    icon: Stethoscope,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    id: 'ophthalmology',
    title: 'Ophthalmology',
    description: 'Complete eye care from vision correction to complex surgical procedures.',
    icon: Eye,
    color: 'bg-teal-100 text-teal-600',
  },
  {
    id: 'diagnostics',
    title: 'Diagnostics & Pathology',
    description: 'State-of-the-art laboratory and imaging services for accurate diagnosis.',
    icon: Activity,
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    id: 'surgery',
    title: 'General Surgery',
    description: 'Minimally invasive and traditional surgical procedures by expert surgeons.',
    icon: Scissors,
    color: 'bg-indigo-100 text-indigo-600',
  },
];

export default function ServicesSection() {
  return (
    <section className="section-padding bg-slate-50/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-brand-600 font-bold tracking-[0.2em] uppercase text-xs mb-4">Our Departments</h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-950 mb-8 leading-tight">Centers of Excellence</h3>
          <p className="text-slate-600 text-xl leading-relaxed font-medium">
            We provide a comprehensive range of specialized medical services, 
            driven by cutting-edge technology and human-centric care.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
                className="group p-8 rounded-[32px] border border-white bg-white/60 backdrop-blur-sm hover:bg-white hover:border-brand-100 hover:shadow-[0_24px_48px_-12px_rgba(0,0,0,0.08)] transition-all duration-500"
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${service.color.replace('blue', 'brand').replace('text-red-600', 'text-red-500').replace('text-purple-600', 'text-purple-500').replace('text-amber-600', 'text-amber-500').replace('text-pink-600', 'text-pink-500').replace('text-blue-600', 'text-brand-600').replace('text-teal-600', 'text-teal-500').replace('text-emerald-600', 'text-emerald-500').replace('text-indigo-600', 'text-indigo-500')} group-hover:scale-110 group-hover:shadow-lg transition-all duration-500`}>
                  <Icon size={32} />
                </div>
                <h4 className="text-2xl font-black text-slate-950 mb-4 tracking-tight">{service.title}</h4>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 font-medium">
                  {service.description}
                </p>
                <Link 
                  to="/specialities" 
                  className="inline-flex items-center text-xs font-black uppercase tracking-widest text-brand-600 hover:text-brand-700 transition-colors"
                >
                  Explore <span className="ml-2 group-hover:translate-x-2 transition-transform duration-300">→</span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-20 text-center">
          <Link 
            to="/specialities" 
            className="btn-secondary px-12 py-4"
          >
            View All Specialized Departments
          </Link>
        </div>
      </div>
    </section>
  );
}
