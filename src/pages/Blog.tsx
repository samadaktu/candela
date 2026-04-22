import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const blogPosts = [
  {
    id: 1,
    title: "10 Warning Signs of Heart Disease You Shouldn't Ignore",
    excerpt: "Heart disease remains one of the leading causes of health complications. Learn to identify the early warning signs to protect yourself.",
    category: "Cardiology",
    author: "Dr. Rajesh Kumar",
    date: "Oct 15, 2023",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1505506874110-6a7a6c9924cb?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Understanding Child Nutrition: A Guide for Parents",
    excerpt: "Proper nutrition is vital for a child's growth and development. Discover the essential nutrients your child needs at different stages.",
    category: "Pediatrics",
    author: "Dr. Neha Gupta",
    date: "Oct 22, 2023",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Preventing Joint Pain as You Age",
    excerpt: "Aging doesn't have to mean living with joint pain. Explore lifestyle changes and exercises that can help maintain joint health.",
    category: "Orthopedics",
    author: "Dr. Amit Singh",
    date: "Nov 05, 2023",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1552674605-15c214e69b59?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "The Importance of Regular Health Checkups",
    excerpt: "Preventive care is the best care. Find out why annual comprehensive health screenings are crucial for early disease detection.",
    category: "General Health",
    author: "Dr. Vikram Verma",
    date: "Nov 12, 2023",
    readTime: "4 min read",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Managing Stress for Better Mental Health",
    excerpt: "Chronic stress can manifest as physical illness. Learn effective strategies to manage stress and improve your overall well-being.",
    category: "Wellness",
    author: "Dr. Priya Sharma",
    date: "Nov 18, 2023",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    title: "Diabetes Diet: What to Eat and What to Avoid",
    excerpt: "Managing diabetes effectively starts in the kitchen. A comprehensive guide to building a healthy meal plan for blood sugar control.",
    category: "Internal Medicine",
    author: "Dr. Vikram Verma",
    date: "Dec 02, 2023",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Blog() {
  return (
    <div className="pt-8 pb-20 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-slate-900 text-white py-16 mb-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Health Blog & News</h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Stay informed with the latest health tips, medical news, and insights from our expert doctors.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition-all group flex flex-col h-full"
            >
              <div className="aspect-[16/10] overflow-hidden relative">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  {post.category}
                </div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} /> {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} /> {post.readTime}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-slate-600 mb-6 line-clamp-3 flex-grow">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
                      <User size={16} />
                    </div>
                    {post.author}
                  </div>
                  <button className="text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 text-sm">
                    Read More <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <button className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-slate-200 hover:border-blue-600 text-slate-700 hover:text-blue-600 font-semibold rounded-full transition-colors">
            Load More Articles
          </button>
        </div>
      </div>
    </div>
  );
}
