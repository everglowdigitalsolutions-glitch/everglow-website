'use client';
import { useState } from 'react';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import { motion } from "framer-motion"; // 1. Import motion from framer-motion

const containerVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { 
      duration: 0.8, 
      ease: [0.22, 1, 0.36, 1] as any 
    }
  }
};
const imageVariants = {
  hidden: { opacity: 0, scale: 0.8, rotate: -5 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    rotate: 0, 
    transition: { duration: 0.8, ease: "easeOut" } 
  }
} as any;

// 1. Add these variants at the top of your file with your other variants
const gridVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
} as any; // <--- ADD THIS

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
} as any;


export default function AboutUs(){
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
  <div className="relative z-10 bg-[#070b24] min-h-screen">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-[#1B2EA6]/90 backdrop-blur-xl">
              <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                  {/* Logo */}
                  <div className="flex items-center cursor-pointer">
                    <img src="/primarylogo.png" alt="Everglow Logo" className="w-auto h-10 object-contain" />
                  </div>

                   <button 
            className="md:hidden text-white font-bold text-2xl p-4 z-[101] relative" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>
              
                  {/* Desktop Navigation */}
                  <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-white/70">
                    <a href="/#hub" className="hover:text-white transition-colors">Home</a>
                    
              
                    {/* Services Dropdown */}
                    
      <div className="relative group h-20 flex items-center">
        <button className="hover:text-white transition-colors flex items-center gap-1">
          Services ▾
        </button>
        
        {/* Dropdown Menu */}
        <div className="absolute left-0 top-full w-64 bg-white text-[#1B2EA6] shadow-2xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
          
          <Link href="/services/digital-marketing" className="block px-4 py-3 hover:bg-slate-50 transition-colors">
             Digital Marketing & AI-Powered Solutions
          </Link>
          
          <Link href="/services/training" className="block px-4 py-3 hover:bg-slate-50 transition-colors">
             Digital Entrepreneurship & Training
          </Link>
          
        
        </div>
      </div>
              
                   <div className="h-20 flex items-center">
  <Link 
    href="/about" 
    className="hover:text-white transition-colors uppercase tracking-widest text-xs font-bold"
  >
    About
  </Link>
</div>
              
                      <Link href="/portfolio" className="hover:text-white transition-colors">
  Portfolio
</Link>
                  </div>
              
                  {/* CTA Button */}
                  <Link 
                    href="https://wa.me/254790601701" 
                    target="_blank"
                    className="bg-[#FFBA00] hover:bg-[#e0a400] text-[#1B2EA6] text-xs font-black uppercase tracking-wider py-3 px-6 rounded-lg transition-all duration-300 shadow-lg"
                  >
                    Get Free Consultation
                  </Link>
                </div>
    </nav>

{isMenuOpen && (
  <div className="md:hidden fixed inset-0 z-[100] bg-[#1B2EA6] flex flex-col items-center justify-center gap-8 text-3xl font-bold text-white p-6">
    {/* Navigation Links */}
    <Link href="/#hub" onClick={() => setIsMenuOpen(false)}>Home</Link>
    
    <div className="flex flex-col items-center gap-4">
      <span className="text-yellow-500 text-sm uppercase tracking-widest">Services</span>
      <Link href="/services/digital-marketing" onClick={() => setIsMenuOpen(false)}>Digital Marketing</Link>
      <Link href="/services/training" onClick={() => setIsMenuOpen(false)}>Training</Link>
    </div>

    <Link href="/about" onClick={() => setIsMenuOpen(false)}>About</Link>
    <Link href="/portfolio" onClick={() => setIsMenuOpen(false)}>Portfolio</Link>

    {/* CLOSE MENU BUTTON AT THE BOTTOM */}
    <button 
      onClick={() => setIsMenuOpen(false)}
      className="mt-10 border border-white/20 px-8 py-3 rounded-full text-lg hover:bg-white/10 transition-colors"
    >
      Close Menu
    </button>
  </div>
)}
        
        {/* NEW HEADER SECTION */}
     <section className="py-32 lg:py-40 min-h-[80vh] flex items-center px-6 bg-[#101640] rounded-[3rem] my-12 border-y border-white/10 shadow-lg">
  <div className="max-w-6xl w-full mx-auto grid md:grid-cols-2 gap-16 items-center">
    
    {/* Text Content with Animation */}
    <motion.div 
            initial={{ opacity: 0, x: -30 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-10"
          >

      {/* Micro-label */}
      <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <span className="text-[#FFBA00] font-black text-[11px] uppercase tracking-[0.25em]">About Everglow</span>
            </div>
      
      {/* Main Impact Statement */}
      <h2 className="text-4xl md:text-5xl font-black text-white leading-[1.15] tracking-tight">
              Individuals move from zero income clarity to{' '}
              <span className="block mt-2 text-white/60">stable digital income systems.</span>
            </h2>
            
            <div className="relative pl-8 border-l-4 border-[#FFBA00]">
              <p className="text-2xl font-light text-white/90 italic leading-relaxed">
                "Our impact is not measured in certificates; it is measured in transformation."
              </p>
            </div>
          </motion.div>

    {/* Image Content */}
   
  <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative rounded-[2rem] overflow-hidden border border-white/20 shadow-2xl"
          >
            <img 
              src="/2ND PMIMAGE.jpg" 
              alt="Our Impact Transformation" 
              className="w-full h-full object-cover aspect-[4/3] transition-transform duration-700 hover:scale-105" 
            />
          </motion.div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6 py-12 space-y-24 text-white">
        
        {/* VISION & MISSION BLOCKS */}
      <motion.section 
  variants={gridVariants}
  initial="hidden"
  whileInView="visible"
  // REMOVE 'once: true' so it animates every time it scrolls into view
  viewport={{ amount: 0.2 }} 
  className="grid md:grid-cols-2 gap-8"
>
  {/* Vision Card */}
  <motion.div variants={cardVariants} className="bg-white/5 p-10 rounded-3xl border border-white/10">
    <img src="/vision.jpg" alt="Vision" className="w-full h-48 object-cover rounded-2xl mb-6" />
    <h2 className="text-4xl font-black text-[#FFBA00] mb-6">Our Vision</h2>
    <p className="text-lg leading-relaxed text-white">To become Africa’s leading digital innovation and entrepreneurship powerhouse, transforming lives, businesses, and communities through technology.</p>
  </motion.div>

  {/* Mission Card */}
  <motion.div variants={cardVariants} className="bg-[#FFBA00]/10 p-10 rounded-3xl border border-[#FFBA00]/20">
    <img src="/impact 3.png" alt="Mission" className="w-full h-48 object-cover rounded-2xl mb-6" />
    <h2 className="text-4xl font-black text-[#FFBA00] mb-6">Our Mission</h2>
    <p className="text-lg leading-relaxed text-white">To empower individuals and organizations with world-class digital solutions, AI, tech training, and entrepreneurship in the modern digital economy.</p>
  </motion.div>
</motion.section>

        {/* CORE VALUES WITH IMAGE BLOCK */}
      <section className="grid md:grid-cols-2 gap-12 items-center">
  {/* The image_1a2146.jpg animates separately */}
  <motion.div 
    variants={imageVariants}
    initial="hidden"
    whileInView="visible"
    viewport={{ amount: 0.2 }}
    className="h-[400px] w-full rounded-3xl overflow-hidden border border-white/10"
  >
    <img src="viandmi.png" alt="Core Values Visualization" className="w-full h-full object-cover" />
  </motion.div>

  {/* Words animate one after the other using stagger */}
  <motion.div 
    variants={gridVariants} 
    initial="hidden" 
    whileInView="visible" 
    viewport={{ amount: 0.2 }}
    className="space-y-4"
  >
    <h2 className="text-4xl font-black mb-8 text-white">Our Core Values</h2>
    {[
      { title: "Innovation", desc: "We embrace emerging technologies and forward-thinking solutions." },
      { title: "Impact Over Certificates", desc: "We prioritize practical skills that generate real income." },
      { title: "Excellence", desc: "We deliver high-quality services and training." },
      { title: "Integrity", desc: "We operate with transparency and professionalism." }
    ].map((val, i) => (
      <motion.div key={i} variants={cardVariants} className="flex gap-4 p-4 bg-white/5 rounded-xl border border-white/5">
        <span className="text-[#FFBA00] font-bold min-w-[120px]">{val.title}</span>
        <span className="text-white">{val.desc}</span>
      </motion.div>
    ))}
  </motion.div>
</section>

        {/* IMPACT & PHILOSOPHY BLOCK */}
        <section className="bg-gradient-to-br from-blue-900 to-black p-12 rounded-3xl border border-white/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <img src="/loopng.png" alt="Impact Graphic" className="w-45 h-45" />
          </div>
          
          <h2 className="text-3xl font-bold mb-8 text-white">Over the past five years:</h2>
          <div className="grid md:grid-cols-2 gap-12">
            <ul className="space-y-4">
              {["6,000+ individuals trained", "Hundreds of entrepreneurs launched", "Multiple SMEs digitized", "Corporate teams transformed"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-lg text-white"><CheckCircle className="text-[#FFBA00]" /> {item}</li>
              ))}
            </ul>
            <div className="bg-white/5 p-8 rounded-2xl border border-white/5 flex flex-col justify-center">
              <p className="text-xl italic text-white">"Our impact is not measured in certificates. It is measured in transformation."</p>
              <img src="/primarylogo.png" alt="Philosophy Tag" className="mt-6 w-24 opacity-60" />
            </div>
          </div>
        </section>
         {/* PROFESSIONAL FOOTER */}
      <footer className="w-full border-t border-white/10 bg-[#070b24] mt-20">
        <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <img src="/primarylogo.png" alt="Everglow Logo" className="h-8 w-auto object-contain" />
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Empowering businesses with AI-driven digital strategies and immersive technology experiences.
            </p>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Quick Links</h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li><a href="#about-us" className="hover:text-[#FFBA00] transition-colors">About Us</a></li>
              <li><a href="#portfolio" className="hover:text-[#FFBA00] transition-colors">Portfolio</a></li>
              <li><a href="/services/consulting" className="hover:text-[#FFBA00] transition-colors">Consulting Services</a></li>
            </ul>
          </div>

          {/* Column 3: Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-4">Contact</h4>
            <div className="space-y-2 text-white/70 text-sm">
              <p>Email: contact@everglow.com</p>
              <p>WhatsApp: +254 790 601 701</p>
            </div>
          </div>
        </div>


       {/* Copyright Bar */}
        <div className="max-w-7xl mx-auto px-6 py-8 border-t border-black/10 bg-white text-center md:text-left">
  <p className="text-[#070b24] text-xs font-bold uppercase tracking-widest">
    © {new Date().getFullYear()} Everglow Digital. All rights reserved.
  </p>
</div>
</footer>
      </main>
    </div>
  );
}