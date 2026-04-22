import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Phone, X, HeartPulse } from 'lucide-react';

export default function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 30, scale: 0.9, filter: 'blur(10px)' }}
            className="glass rounded-[32px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] p-6 mb-6 w-80 border-white"
          >
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="bg-brand-100 p-2 rounded-xl text-brand-600">
                  <HeartPulse size={22} />
                </div>
                <span className="font-black text-slate-950 tracking-tight">Need Assistance?</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-4">
              <a 
                href="tel:+918439642629"
                className="flex items-center gap-4 w-full p-4 bg-red-50 hover:bg-red-100 text-red-600 rounded-2xl transition-all duration-300 border border-red-100 group"
              >
                <div className="bg-red-500 text-white p-2.5 rounded-xl group-hover:scale-110 transition-transform shadow-lg shadow-red-200">
                  <Phone size={20} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-black uppercase tracking-widest text-red-500/60">Emergency Line</p>
                  <p className="font-black text-red-600">+91 84396 42629</p>
                </div>
              </a>
              
              <a 
                href="https://wa.me/918439642629"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 w-full p-4 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 rounded-2xl transition-all duration-300 border border-emerald-100 group"
              >
                <div className="bg-emerald-500 text-white p-2.5 rounded-xl group-hover:scale-110 transition-transform shadow-lg shadow-emerald-200">
                  <MessageCircle size={20} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] font-black uppercase tracking-widest text-emerald-500/60">WhatsApp Support</p>
                  <p className="font-black text-emerald-600">Start Consultation</p>
                </div>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-16 h-16 bg-brand-600 text-white rounded-2xl flex items-center justify-center shadow-2xl shadow-brand-400/40 hover:bg-brand-700 transition-all hover:scale-110 hover:-translate-y-1 active:scale-90 group"
      >
        <div className="relative">
          {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-brand-600 animate-ping"></span>
          )}
        </div>
      </button>
    </div>
  );
}
