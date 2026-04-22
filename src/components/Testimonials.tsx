import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Rahul Verma",
    role: "Patient",
    content: "The care I received at Candela Hospital was exceptional. The doctors were very patient in explaining the procedure, and the nursing staff was incredibly supportive during my recovery.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: 2,
    name: "Meera Singh",
    role: "Patient's Family",
    content: "Admitting my father for a heart condition was stressful, but Dr. Rajesh and his team made us feel secure. The hospital's facilities are top-notch and very clean.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces"
  },
  {
    id: 3,
    name: "Amit Kumar",
    role: "Patient",
    content: "Best orthopedic department in Aligarh. I had a knee replacement surgery here and was walking within days. Highly recommend Candela for any bone-related issues.",
    rating: 4,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces"
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-blue-600/5 -skew-y-3 transform origin-top-left -z-10"></div>
      
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-3">Patient Stories</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">What Our Patients Say</h3>
          <p className="text-slate-600 text-lg">
            We measure our success by the health and satisfaction of our patients. Here are some of their experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative"
            >
              <Quote size={40} className="text-blue-100 absolute top-6 right-6" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    className={i < testimonial.rating ? "text-amber-400 fill-amber-400" : "text-slate-200"} 
                  />
                ))}
              </div>
              
              <p className="text-slate-600 mb-8 leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <h4 className="font-bold text-slate-900">{testimonial.name}</h4>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
