'use client';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

// 1. Carousel Component
function ServicesCarousel() {
  const [index, setIndex] = useState(0);
  const slides = [
    { title: "Immersive Tech Experience", image: "/tech-slide.jpg" },
    { title: "AI-Powered Strategy", image: "/ai-slide.jpg" },
    { title: "Data Analytics", image: "/data-slide.jpg" },
  ];

  return (
    <div className="flex flex-col items-center justify-center p-6 mt-10">
      <div className="bg-white/10 backdrop-blur-md p-8 rounded-3xl border border-white/20 shadow-2xl w-full max-w-lg">
        <div className="relative h-64 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode='wait'>
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
              className="text-center"
            >
              <div className="w-40 h-40 mx-auto bg-white rounded-full mb-6 shadow-inner overflow-hidden">
                 <img src={slides[index].image} alt={slides[index].title} className="object-cover w-full h-full" />
              </div>
              <p className="font-bold text-white text-lg">{slides[index].title}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-between mt-4 px-4 text-white text-2xl font-bold">
          <button onClick={() => setIndex((i) => (i - 1 + slides.length) % slides.length)}>←</button>
          <button onClick={() => setIndex((i) => (i + 1) % slides.length)}>→</button>
        </div>
      </div>
    </div>
  );
}

// 2. Main Page
export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#070b24] text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-[#1B2EA6]/90 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
          <Link href="/"><img src="/primarylogo.png" alt="Logo" className="w-auto h-10 object-contain" /></Link>
          
          <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-white/70">
            <Link href="/#hub">Home</Link>
            
            {/* Services Dropdown */}
            <div className="relative group h-20 flex items-center">
              <button className="hover:text-white transition-colors">Services ▾</button>
              <div className="absolute left-0 top-full w-64 bg-white text-[#1B2EA6] shadow-2xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                <Link href="/services/digital-marketing" className="block px-4 py-3 hover:bg-slate-50">Digital Marketing & AI-Powered Solutions</Link>
                <Link href="/services/training" className="block px-4 py-3 hover:bg-slate-50">Digital Entrepreneurship & Training</Link>
                <Link href="/services/consulting" className="block px-4 py-3 hover:bg-slate-50">Consulting</Link>
              </div>
            </div>
          </div>

          <Link href="https://wa.me/254790601701" target="_blank" className="bg-[#FFBA00] text-[#1B2EA6] text-xs font-black uppercase tracking-wider py-3 px-6 rounded-lg">
            Get Free Consultation
          </Link>
        </div>
      </nav>

      {/* Page Content */}
      <div className="pt-32 max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-black text-center">Our Services</h1>
        <ServicesCarousel />
      </div>
    </main>
  );
}