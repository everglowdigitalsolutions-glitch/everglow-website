'use client';
import Link from 'next/link';
import React, { useState, useEffect } from 'react'; // <--- Make sure 'useEffect' is here
import { motion, AnimatePresence } from "framer-motion";




const clients = [
  { name: "Samuel", company: "Kompworld Computer", before: "Sales were inconsistent and location dependant", after: "Everglow showed me the right strategies and now am running my own shop in bazaar with a steady flow of customers" },
  { name: "Maureen Ambani", company: "Mind interventions hubs", before: "Limited social media visibility, No structured digital strategy", after: "Digital visibility helped transform professional expertise into a more visible and accessible practice" },

   { name: "Princess", company: "Princess Premium Bales", before: "No website, Low visibility, Limited growth", after: "Marketing change everything!  I went from just a small business in Gikomba to importing from China and now I mento other women" },
  { name: "Gabriel", company: "Nath tech", before: "Had Quality products but no marketing strategy", after: "from no strategy to a structured plan" },
  // Add as many as you want here
];


const certificates = [
    { src: "/Certificate_copy_page-0001 (1).jpg", title: "Women in digital business Certificate (WIDB)", desc: "Training of lead trainers Certificate." },
    { src: "/SEO Simplified MasterClass Certificate - IIDE.jpg", title: "Indian Institute of Digital Education (IIDE)", desc: "Certificate of participation." },
    { src: "/cert.jpeg", title: "Google Hustle Academy Certificate  ", desc: "Small business bootcamp training." },
    { src: "/ZU_page-0001.jpg", title: "Zetech University Certificate", desc: "Certificate of participation." },
    { src: "/cc_page-0001.jpg", title: "Global disciples Certificate", desc: "Global disciples Small business development training." },
    { src: "/KESA_page-0001.jpg", title: "Certificate of participation", desc: "National students Entrepreneurship summit." },
    { src: "/GWS_page-0001.jpg", title: "George Wachiuri school of mentorship Certificate", desc: "6 months empowerment on Entrepreneurship and SME Growth ." },
  ];

 function ExecutiveCertification() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedImage]);

  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false }}
        className="flex items-center gap-4 mb-16"
      >
        <img src="/primarylogo.png" alt="Professional Icon" className="w-12 h-12 object-contain" />
        <div>
          <h2 className="text-3xl font-black text-white">CEO Professional Credentials</h2>
          <p className="text-white/60">Verified expertise through rigorous educational pathways.</p>
        </div>
      </motion.div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
       {certificates.map((cert, index) => (
  <motion.div 
    key={index}
    // ... your motion props
  >
    <a href={cert.src} target="_blank" rel="noopener noreferrer" className="block">
      <img src={cert.src} alt={cert.title} className="rounded-lg w-full h-32 object-cover mb-4" />
      <h4 className="font-bold text-white mb-1">{cert.title}</h4>
      <p className="text-xs text-white/50 leading-relaxed">{cert.desc}</p>
    </a>
  </motion.div>
))}
      </div>

      {/* Modal */}
   <AnimatePresence>
  {selectedImage && (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => setSelectedImage(null)}
      className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 backdrop-blur-md"
    >
      {/* Explicit Close Button */}
      <button 
        onClick={() => setSelectedImage(null)}
        className="absolute top-10 right-10 text-white text-4xl hover:text-yellow-500 transition-colors"
      >
        ✕ Close
      </button>

      <motion.img 
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
        onClick={(e) => e.stopPropagation()} 
        src={selectedImage} 
        className="max-w-full max-h-[85vh] rounded-xl shadow-2xl border border-white/20"
      />
    </motion.div>
  )}
</AnimatePresence>
    </section>
  );
}



// 1. THE TRANSFORMATION COMPONENT (Place this outside your PortfolioPage function)
function TransformationSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % clients.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-20 px-6 max-w-4xl mx-auto text-center">
      <h2 className="text-3xl font-black text-white mb-10">Client Transformations</h2>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className="bg-white/5 p-10 rounded-3xl border border-white/10"
        >
          <h3 className="text-2xl font-bold text-[#FFBA00]">{clients[index].name}</h3>
          <p className="text-white/60 mb-8 font-medium tracking-widest uppercase text-sm">{clients[index].company}</p>
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div>
              <p className="text-white/50 text-sm mb-2">BEFORE WE MET</p>
              <p className="text-white text-lg">{clients[index].before}</p>
            </div>
            <div>
              <p className="text-[#FFBA00] text-sm mb-2">AFTER EVERGLOW</p>
              <p className="text-white text-lg font-semibold">{clients[index].after}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}


export default function PortfolioPage() {
  // Define the state and image array here
  const [currentIdx, setCurrentIdx] = useState(0);
  const seminarImages = ['pic22.png', 'pic11.png'];
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  

  // 1. Define your data structure
const seminarData = [
  { 
    title: "LAST FIVE YEARS", 
    subtitle: "6000+ PEOPLE TRAINED SHOWCASE", 
    tag: "Click on next showcase to view all", 
    image: "PM1.jpeg",
    desc: "A comprehensive look at our five-year journey of digital empowerment across Africa.", // Your description
},
  { 
    title: "LAST FIVE YEARS", 
    subtitle: "6000+ PEOPLE TRAINED SHOWCASE", 
    tag: "Click on next showcase to view all", 
    image: "PM2.jpeg",
    desc: "Tittle: Leveraging Digital Skills for Sustainable Income.📍 Mount Kenya University Thika.🗓️ 17 August 2024. 👥 3000 Participants", // Your description
},
  { 
    title: "LAST FIVE YEARS", 
    subtitle: "6000+ PEOPLE TRAINED SHOWCASE", 
    tag: "Click on next showcase to view all", 
    image: "PM3.jpeg",
    desc: "Tittle: Digital Entrepreneurship Event.📍 American Spaces, Nairobi County 🗓️ 17 February 2025. 👥 50 Participants", // Your description
},
  { 
    title: "LAST FIVE YEARS", 
    subtitle: "6000+ PEOPLE TRAINED SHOWCASE", 
    tag: "Click on next showcase to view all", 
    image: "PM4.jpeg",
    desc: "Tittle: Digital Skills for Income Generation.📍 Maseno University, Kisumu County. 🗓️ 17 September 2024. 👥 2000 University Students", // Your description
},
  { 
    title: "LAST FIVE YEARS", 
    subtitle: "6000+ PEOPLE TRAINED SHOWCASE", 
    tag: "Click on next showcase to view all", 
    image: "PM5.jpeg",
    desc: "Tittle: Digital Entrepreneurship Workshop.📍 Kahawa Wendani. 🗓️ 17 June 2025. 👥 30 Participants", // Your description
},
{ 
    title: "LAST FIVE YEARS", 
    subtitle: "6000+ PEOPLE TRAINED SHOWCASE", 
    tag: "Click on next showcase to view all", 
    image: "PM7.jpeg",
    desc: "Tittle: Digital Marketing Training. 👥 2000+ Students Impacted. 📍 Mount Kenya University Thika. 🗓️ June 2026", // Your description
},

{   title: "LAST FIVE YEARS", 
    subtitle: "6000+ PEOPLE TRAINED SHOWCASE", 
    tag: "Click on next showcase to view all", 
    image: "University of Nairobi.jpeg",
    desc: "Tittle: Digital enterpreneurship. 👥 1500 Students Impacted. 📍 University of Nairobi. 🗓️ June 2024", // Your description
},

{   title: "LAST FIVE YEARS", 
    subtitle: "6000+ PEOPLE TRAINED SHOWCASE", 
    tag: "Click on next showcase to view all", 
    image: "Digital Skills Training.jpeg",
    desc: "Tittle: Digital Skills Training event  👥 20 peoples Impacted. 📍 American Spaces Moi University. 🗓️ August 2024", // Your description
},
{   title: "LAST FIVE YEARS", 
    subtitle: "6000+ PEOPLE TRAINED SHOWCASE", 
    tag: "Click on next showcase to view all", 
    image: "Event on 1000 Startups.jpeg",
    desc: "Tittle: Speaking On digital marketing 👥 30 peoples attended 📍 American Spaces Moi University. 🗓️ April 2023", // Your description
},

{   title: "LAST FIVE YEARS", 
    subtitle: "6000+ PEOPLE TRAINED SHOWCASE", 
    tag: "Click on next showcase to view all", 
    image: "Mrmcyepprogram.jpeg",
    desc: "Tittle: Digital skills Training  👥 20 Students attended 📍 kasarani. 🗓️ March 2023", // Your description
},
{   title: "LAST FIVE YEARS", 
    subtitle: "6000+ PEOPLE TRAINED SHOWCASE", 
    tag: "Click on next showcase to view all", 
    image: "Vision Program.jpeg",
    desc: "Tittle: Vision program  👥 Over 200 youth and woman got empowered in my first training on Digital skills 📍 Roysambu. 🗓️ March 2021", // Your description
}
  
];

  // 1. Define state here, inside the main component
  const [logo, setLogo] = useState("/primarylogo.png");

  const handleLogoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setLogo(URL.createObjectURL(event.target.files[0]));
    }
  };

  return (
    <main className="bg-[#070b24] min-h-screen overflow-x-hidden">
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
        <div className="absolute left-0 top-full w-64 bg-[#070b24]/50 text-white shadow-2xl rounded-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
  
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
<section className="relative w-full h-[45vh] flex flex-col items-center justify-center bg-[#1B2EA6]">
  
  {/* The Brand Identity - Bouncing Animation */}
  <motion.div 
    className="relative z-10 flex flex-col items-center"
    initial={{ scale: 0.8, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ 
      type: "spring", 
      stiffness: 200, 
      damping: 10,
      repeat: 2,           // Bounces 3 times total
      repeatDelay: 0.5     // Pause between each bounce
    }}
  >
    <img 
      src="/primarylogo.png" 
      alt="Everglow Digital Solutions" 
      className="w-auto h-24 md:h-32 object-contain" 
    />
    <p className="text-white/80 font-light tracking-[0.3em] uppercase mt-4 text-sm md:text-base">
      Strategic Digital Solutions
    </p>
  </motion.div>

  {/* Subtle decorative element */}
  <div className="absolute inset-0 opacity-10 pointer-events-none">
     <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
  </div>
</section>

      
    {/* About Everglow Section */}
      {/* 1. About Everglow Section */}
<section className="relative pt-32 pb-20 px-10 bg-[#1B2EA6] text-white overflow-hidden">
  
  {/* WATERMARK LOGO */}
  <div className="absolute top-1/2 left-0 translate-x-1/3 -translate-y-1/2 opacity-[0.07] pointer-events-none">
    <img 
      src="/loopng.png" 
      alt="Watermark" 
      className="w-[600px] h-auto object-contain" 
    />
  </div>

  <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
    
    {/* Text Section (Left) - Now triggers on every scroll into view */}
    <motion.div
      initial={{ x: -100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }} // Changed from 'animate' to 'whileInView'
      viewport={{ once: false }}          // Triggers animation every time it enters the screen
      transition={{ 
        type: "spring", 
        stiffness: 100, 
        damping: 10,
        duration: 0.8 
      }}
    >
      <span className="text-yellow-500 font-bold tracking-[0.2em] uppercase text-sm mb-2 block">
        About Everglow
      </span>
      <h1 className="text-5xl font-black mb-6 leading-tight">
        Empowering Africa Digitally
      </h1>
      <p className="text-xl opacity-90 leading-relaxed">
        Everglow Digital Solutions is a premier hub for digital entrepreneurship. 
        We bridge the gap between traditional business and AI-driven growth.
      </p>
    </motion.div>
    
    {/* Right Side Image - Triggers on every scroll into view */}
    <motion.img 
      initial={{ x: 100, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: false }}         // Changed to false to re-trigger on every scroll
      transition={{ 
        type: "spring", 
        stiffness: 80, 
        damping: 15,
        delay: 0.3 
      }}
      src="1ST PM IMAGE.jpg" 
      alt="Company Showcase" 
      className="rounded-2xl shadow-2xl border-4 border-yellow-500 w-full" 
    />
  </div>
</section>

      

      // 2. Seminar Highlights
<section className="py-20 bg-slate-900 text-white px-10 overflow-hidden">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
    
    {/* Text Section with scroll-trigger reset */}
    <AnimatePresence mode="wait">
      <motion.div
        key={currentIdx}
        initial={{ x: -50, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }} // Animation triggers on scroll
        viewport={{ once: false }}          // THIS IS THE KEY CHANGE
        exit={{ x: 50, opacity: 0 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
        className="space-y-6"
      >
        <h2 className="text-4xl font-black text-blue-500">{seminarData[currentIdx].title}</h2>
        <h3 className="text-3xl font-bold">{seminarData[currentIdx].subtitle}</h3>
        <p className="text-gray-300 text-lg">{seminarData[currentIdx].desc}</p>
        
        <div className="bg-gray-800 text-white font-bold px-6 py-3 rounded-lg inline-block">
          {seminarData[currentIdx].tag}
        </div>
        
        <button 
          onClick={() => setCurrentIdx((prev) => (prev + 1) % seminarData.length)}
          className="block bg-yellow-500 text-black px-8 py-3 rounded-full font-bold hover:bg-yellow-400 transition"
        >
          Next Showcase
        </button>
      </motion.div>
    </AnimatePresence>

    {/* Carousel Image Section with scroll-trigger reset */}
    <div className="relative">
      <AnimatePresence mode="wait">
        <motion.img 
          key={currentIdx}
          initial={{ x: 50, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }} // Animation triggers on scroll
          viewport={{ once: false }}          // THIS IS THE KEY CHANGE
          exit={{ x: -50, opacity: 0 }}
          transition={{ type: "spring", stiffness: 80, damping: 15 }}
          src={seminarData[currentIdx].image} 
          alt="Seminar Showcase" 
          className="w-full h-auto rounded-2xl shadow-2xl border-4 border-yellow-500" 
        />
      </AnimatePresence>
    </div>
  </div>
</section>

{/* 2. Services */}
      <section className="py-20 px-10 max-w-6xl mx-auto overflow-x-hidden">
  {/* Animated Header */}
  <motion.h2 
    initial={{ opacity: 0, y: -20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false }}
    className="text-4xl font-black text-center mb-16 text-white tracking-tight"
  >
    Our Services
  </motion.h2>
  
  <div className="grid md:grid-cols-3 gap-8">
    {[
      { title: 'AI Automation', desc: 'Streamlining business workflows with intelligent, autonomous systems.', icon: '🤖' },
      { title: 'Digital Training', desc: 'Empowering individuals and teams with high-impact digital skills.', icon: '🎓' },
      { title: 'Strategic Marketing', desc: 'Data-driven marketing solutions to drive consistent revenue growth.', icon: '📈' }
    ].map((service, index) => (
      <motion.div 
        key={service.title}
        initial={{ opacity: 0, scale: 0.8 }} // Start slightly smaller
        whileInView={{ opacity: 1, scale: 1 }} // Reveal and scale to full size
        viewport={{ once: false, margin: "-100px" }}
        transition={{ 
          type: "spring", 
          stiffness: 100, 
          damping: 15,
          delay: index * 0.2 // Staggered delay: 0.2s, 0.4s, 0.6s
        }}
        className="p-10 bg-white shadow-2xl rounded-2xl text-center border-b-8 border-[#FFBA00] hover:translate-y-[-10px] transition-all duration-300"
      >
        <div className="w-20 h-20 bg-[#1B2EA6]/10 rounded-2xl mx-auto mb-6 flex items-center justify-center text-4xl">
          {service.icon}
        </div>
        <h3 className="font-black text-2xl text-[#1B2EA6] mb-4">{service.title}</h3>
        <p className="text-gray-600 leading-relaxed">{service.desc}</p>
      </motion.div>
    ))}
  </div>
</section>


      {/* 4. Strategic Roadmap */}
    <section className="py-20 px-10 bg-[#1B2EA6] text-white">
  <motion.h2 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false }}
    className="text-4xl font-black text-center mb-16"
  >
    2026–2030 Strategic Roadmap
  </motion.h2>
  
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-4">
    {[
      { year: "2026", title: "Foundation Scale", points: ["County-wide digital empowerment", "Launch AI-powered incubator", "Reach 15,000 trained"] },
      { year: "2027", title: "Institutional Expansion", points: ["University & college partnerships", "Corporate transformation contracts", "30,000 individuals reached"] },
      { year: "2028", title: "Continental Reach", points: ["Expand to 3 new African markets", "Launch digital innovation hub", "50,000 reached"] },
      { year: "2029", title: "Ecosystem Maturity", points: ["Full AI product suite live", "International org. partnerships", "75,000 reached"] },
      { year: "2030", title: "Vision Achieved", points: ["Africa's No.1 Digital Hub", "100,000 lives transformed", "Sustainable, recurring revenue"] }
    ].map((item, index) => (
      <motion.div
        key={item.year}
        initial={{ opacity: 0, y: 50, rotateX: -20 }} // Start tilted and low
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }} // Flip up to flat and reveal
        viewport={{ once: false, margin: "-50px" }}
        transition={{ 
          type: "spring", 
          stiffness: 100, 
          damping: 12,
          delay: index * 0.15 // Each card waits 0.15s longer than the last
        }}
        className="bg-blue-800 p-6 rounded-xl border-t-4 border-yellow-500 shadow-xl"
      >
        <h3 className="text-2xl font-black text-yellow-500 mb-2">{item.year}</h3>
        <h4 className="font-bold text-lg mb-4">{item.title}</h4>
        <ul className="space-y-2 text-sm opacity-90">
          {item.points.map((point, idx) => (
            <li key={idx} className="flex items-start">
              <span className="mr-2">•</span> {point}
            </li>
          ))}
        </ul>
      </motion.div>
    ))}
  </div>
</section>

{/* 4. "Media & Industry Features" section, */}
<section className="py-20 bg-gray-50 px-6">
  {/* Animated Header */}
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false }}
    transition={{ duration: 0.6 }}
    className="text-center mb-16 max-w-2xl mx-auto space-y-6"
  >
    <div className="flex justify-center items-center gap-2">
      <div className="h-1 w-12 bg-[#FFBA00] rounded-full"></div>
      <span className="text-[#1B2EA6] font-bold text-xs uppercase tracking-[0.2em]">Authority</span>
    </div>
    <h4 className="text-4xl md:text-5xl font-black text-[#1B2EA6] tracking-tight">
      Media & Industry Features
    </h4>
    <p className="text-gray-500 text-lg leading-relaxed max-w-lg mx-auto">
      Showcasing our leadership contributions to the evolving digital entrepreneurship landscape across Africa.
    </p>
  </motion.div>
  
  <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
    {[
      { video: "https://www.youtube.com/embed/uKW7qLCA11E", title: "Live Interview", desc: "Wachuiuri School of mentorship", isLocal: false },
      { 
  video: "https://www.youtube.com/embed/KJv5o_sluOQ?si=DaoUicKuChTQ7Zf1", 
  title: "Live TV Interview", 
  desc: "Discussion on start up contest at MKU", 
  isLocal: false 
},
      {
  video: "https://www.youtube.com/embed/3t6HnGZhDdU",
  title: "The GRIND Interview",
  desc: "Tv47 interview",
  isLocal: false,
}
    ].map((item, idx) => (
      <motion.div 
        key={idx}
        initial={{ opacity: 0, y: 40 }} // Starts lower
        whileInView={{ opacity: 1, y: 0 }} // Lifts up into place
        viewport={{ once: false, margin: "-100px" }}
        transition={{ 
          type: "spring", 
          stiffness: 80, 
          damping: 15,
          delay: idx * 0.2 // Staggers each video entrance
        }}
        className="bg-white p-5 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 flex flex-col hover:shadow-[0_8px_30px_rgb(27,46,166,0.15)] transition-all duration-300"
      >
        <div className="mb-6 overflow-hidden rounded-2xl bg-black">
          {item.isLocal ? (
            <video className="w-full aspect-video" controls src={item.video} />
          ) : (
            <iframe className="w-full aspect-video" src={item.video} allowFullScreen />
          )}
        </div>
        
        <h3 className="font-black text-xl text-[#1B2EA6] mb-2 text-center">{item.title}</h3>
        <p className="text-gray-500 text-center text-sm leading-relaxed">{item.desc}</p>
      </motion.div>
    ))}
  </div>
</section>
   
   
    //testimonia video
<section className="py-20 bg-slate-100 px-6">
  <div className="text-center mb-16 space-y-4">
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 80 }}
      viewport={{ once: false }}
      className="inline-block h-1 bg-[#FFBA00] rounded-full mb-2"
    ></motion.div>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }}
      className="text-4xl md:text-5xl font-black text-[#1B2EA6] tracking-tight"
    >
      Proof of Impact
    </motion.h2>
  </div>

  <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
    {[
      { url: "https://www.youtube.com/embed/-RBrRMB7Nm4", title: "Princess from kenya" },
      { url: "https://www.youtube.com/embed/LPj0U13Xeus", title: "Grace from kenya" },
      { url: "https://www.youtube.com/embed/14RWNaGOw_M", title: "Chika from Nigeria"}

    ].map((video, idx) => (
      <motion.div 
        key={idx}
        initial={{ opacity: 0, scale: 0.9 }} // Start smaller
        whileInView={{ opacity: 1, scale: 1 }} // Scale up to full
        viewport={{ once: false, margin: "-100px" }}
        transition={{ 
          type: "spring", 
          stiffness: 70, 
          damping: 15, 
          delay: idx * 0.2 // Staggered arrival
        }}
        className="bg-white p-4 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300"
      >
        <div className="w-full aspect-video rounded-xl bg-black mb-4 overflow-hidden">
        <iframe 
          className="w-full h-full"
          src={video.url} 
          title={video.title}
          allowFullScreen
        />
      </div>
        <h3 className="font-bold text-[#1B2EA6] text-center">{video.title}</h3>
      </motion.div>
    ))}
  </div>
</section>

{/* Make sure it looks like this inside your main page */}
<TransformationSlider />


{/* Displays all 5 certificates in a professional grid */}
<ExecutiveCertification />



      {/* Footer */}
      <footer className="py-10 text-center border-t border-white/10 text-gray-400">
        <p className="font-bold text-white">CEO Office | Everglow Digital Solutions</p>
        <p>Confidential - For Prospective Bank Partners | 2026</p>
      </footer>
    </main>
  );
}