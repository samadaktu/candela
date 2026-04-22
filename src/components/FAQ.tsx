import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "What are the visiting hours for patients?",
    answer: "General visiting hours are from 10:00 AM to 1:00 PM and 4:00 PM to 7:00 PM. For ICU patients, visiting is restricted to 11:00 AM - 12:00 PM and 5:00 PM - 6:00 PM, with only one attendant allowed at a time."
  },
  {
    question: "Do you accept health insurance?",
    answer: "Yes, we are empanelled with major health insurance providers and TPAs. Please contact our billing desk or check our insurance page for the complete list of accepted providers."
  },
  {
    question: "Is emergency service available 24/7?",
    answer: "Yes, our Emergency and Trauma Center operates 24 hours a day, 7 days a week, staffed with experienced emergency physicians and equipped with advanced life-saving technology."
  },
  {
    question: "How can I book an appointment with a specialist?",
    answer: "You can book an appointment through our website, by calling our helpline (+91 8439642629), or by visiting the hospital reception in person."
  },
  {
    question: "Do you have in-house pharmacy and diagnostic services?",
    answer: "Yes, Candela Hospital has a 24/7 in-house pharmacy and a fully equipped diagnostic center including Pathology, X-Ray, Ultrasound, and CT Scan facilities."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-blue-600 font-semibold tracking-wider uppercase text-sm mb-3">FAQ</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Frequently Asked Questions</h3>
            <p className="text-slate-600 text-lg mb-8">
              Find answers to common questions about our hospital services, policies, and facilities. If you need further assistance, please don't hesitate to contact us.
            </p>
            
            <div className="hidden lg:block relative rounded-3xl overflow-hidden aspect-[4/3]">
              <img 
                src="/images/hospital-exterior.jpg" 
                alt="Hospital Reception" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-blue-600/20 mix-blend-multiply"></div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`border rounded-2xl overflow-hidden transition-colors ${
                  openIndex === index ? 'border-blue-600 bg-blue-50/50' : 'border-slate-200 bg-white hover:border-blue-300'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className={`font-semibold pr-4 ${openIndex === index ? 'text-blue-700' : 'text-slate-800'}`}>
                    {faq.question}
                  </span>
                  <ChevronDown 
                    className={`shrink-0 transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-blue-600' : 'text-slate-400'}`} 
                    size={20} 
                  />
                </button>
                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
