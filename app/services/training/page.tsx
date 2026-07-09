'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// 1. Data arrays defined at the top (ONLY ONE declaration for each!)
const services = [
  {
    title: "1. Digital Income Foundations",
    features: ["Online Business Setup", "Skill Monetization Strategy", "Freelancing & Remote Work Systems"],
    desc: "Build a solid foundation for earning online",
    color: "bg-blue-50 border-blue-200 text-blue-900"
  },
  {
    title: "2. Content & Personal Brand Growth",
    features: ["Personal Branding & Authority Building", "YouTube & Content Monetization"],
    desc: "Turn your visibility into influence and income",
    color: "bg-yellow-50 border-yellow-200 text-yellow-900"
  },
  {
    title: "3. Digital Business & Sales Systems",
    features: ["E-commerce Business Setup", "Digital Payment Systems (PayPal, Stripe, etc.)"],
    desc: "Create systems that support and scale your income",
    color: "bg-green-50 border-green-200 text-green-900"
  },
  {
    title: "4. AI for Entrepreneurs",
    features: ["AI Tools for Business Growth", "Workflow Automation"],
    desc: "Work smarter, faster, and more efficiently",
    color: "bg-purple-50 border-purple-200 text-purple-900"
  }
];

const gridData = [
  { title: "Our Focus", description: "We equip individuals and teams with the skills, systems, and tools needed to build sustainable digital income and grow in today's economy.", icon: "🎯" },
  { title: "For Who", description: "Professionals building extra income, students & young entrepreneurs, creators, and individuals transitioning into digital work.", icon: "👥" },
  { title: "Corporate Application", description: "We help organizations increase revenue, improve communication, integrate AI into operations, and optimize workflows.", icon: "🏢" },
  { title: "Core Message", description: "Your profession is not your only income source. Your skill is your real asset.", icon: "💡" }
];

export default function ServicesPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <main className="min-h-screen bg-[#070b24] text-white">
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
  <div className="absolute left-0 top-full w-64 bg-[#070b24] text-white shadow-2xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
  
  <Link href="/services/digital-marketing" className="block px-4 py-3 hover:bg-[#1B2EA6] transition-colors">
     Digital Marketing & AI-Powered Solutions
  </Link>
  
  <Link href="/services/training" className="block px-4 py-3 hover:bg-[#1B2EA6] transition-colors">
     Digital Entrepreneurship & Training
  </Link>
  
</div>
</div>
        
              {/* About Dropdown */}
              <div className="relative group h-20 flex items-center">
                <button className="hover:text-white transition-colors flex items-center gap-1">
                  About ▾
                </button>
                <div className="absolute left-0 top-full w-48 bg-white text-[#1B2EA6] shadow-2xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <Link href="/about" className="hover:text-[#FFBA00] transition-colors">
  About Us
</Link>
                  
                </div>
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
      

      {/* TRAINING SECTION */}
      <section className="bg-white py-20 px-6 mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <span className="bg-orange-100 text-blue-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">
              Division 2:
            </span>
            <h2 className="text-5xl font-black text-[#070b24] leading-tight">
              Digital Skills & Income Development
            </h2>
            <h3 className="text-3xl font-bold block text-[#FFBA00] font-bold">This is the heart of Everglow Digital Solutions.</h3>
            <p className="text-gray-600 text-lg leading-relaxed">
              We solve one core problem:
Many skilled individuals struggle to turn what they know into
consistent income.
            </p>
          </div>
          
{/* Change p-6 to pt-12 (padding-top) */}
<div className="relative bg-gray-50 pt-6 p-6 rounded-3xl border border-gray-100 shadow-xl">
  <img 
    src="/pic22.png" 
    alt="Supportive Learning" 
    className="rounded-2xl w-full h-[450px] object-cover object-top" 
  />
</div>
        </div>
      </section>

     
{/* SECTION 2: INFO GRID */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
    
    {/* LEFT SIDE: Text and Branding */}
    <div className="space-y-6">
      <h2 className="text-5xl font-black leading-tight text-white">
        Digital Skills & <br/>Income Development
      </h2>
      <p className="text-gray-400 text-lg">
        Most organizations struggle to bridge the digital divide due to complex technology and prohibitive costs. We provide the bridge.
      </p>
    </div>

    {/* RIGHT SIDE: The 2x2 Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {gridData.map((item, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 flex flex-col gap-3 hover:shadow-xl transition-shadow"
        >
          <div className="text-3xl">{item.icon}</div>
          <h3 className="text-lg font-bold text-[#070b24]">{item.title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
        </motion.div>
      ))}
    </div>

  </div>
</section>
 {/* GRID SECTION */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
    {services.map((s, i) => (
      <motion.div 
        key={i}
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: i * 0.1 }}
        whileHover={{ y: -10 }}
        className={`border-2 rounded-3xl p-8 flex flex-col transition-shadow duration-300 ${s.color} shadow-lg hover:shadow-2xl`}
      >
        <h3 className="font-black text-2xl mb-6 leading-tight">{s.title}</h3>
        <ul className="space-y-4 mb-8 flex-1">
          {s.features.map((f, idx) => (
            <li key={idx} className="flex items-start text-sm font-medium">
              <span className="mr-2">✦</span> {f}
            </li>
          ))}
        </ul>
        <p className="text-sm font-semibold opacity-75 border-t border-black/10 pt-4">{s.desc}</p>
      </motion.div>
    ))}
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
              <Link href="/about" className="hover:text-[#FFBA00] transition-colors">
                  About Us
                </Link>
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
        <div className="max-w-7xl mx-auto px-6 py-8 border-t border-white/5 text-center md:text-left">
          <p className="text-white text-xs">
            © {new Date().getFullYear()} Everglow Digital. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
