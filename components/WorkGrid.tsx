import Image from 'next/image';

export default function WorkGrid() {
  // 1. DEFINE YOUR PROJECT DATA HERE
  const projects = [
    {
      id: 1,
      title: "Dental Practice Website & SEO",
      category: "Web Development",
      description: "Custom mobile-first dental websites with built-in local SEO.",
      image: "/images/dental-project.jpg" // Put your image in 'public/images/'
    },
    {
      id: 2,
      title: "AI-Powered University Portal",
      category: "AI & Automation",
      description: "Full-stack AI-powered academic management portal.",
      image: "/images/university-project.jpg"
    },
    {
      id: 3,
      title: "New Project Name",
      category: "Category Name",
      description: "Description here.",
      image: "/images/your-image.jpg"
    },
    // Repeat for ids 4, 5, and 6
    {
      id: 3,
      title: "New Project Name",
      category: "Category Name",
      description: "Description here.",
      image: "/images/your-image.jpg"
    },
    // Repeat for ids 4, 5, and 6
    {
      id: 3,
      title: "New Project Name",
      category: "Category Name",
      description: "Description here.",
      image: "/images/your-image.jpg"
    },
    // Repeat for ids 4, 5, and 6
    {
      id: 3,
      title: "New Project Name",
      category: "Category Name",
      description: "Description here.",
      image: "/images/your-image.jpg"
    },
    // Repeat for ids 4, 5, and 6
    // Add 4 more projects here by following this pattern...
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {projects.map((project) => (
        <div key={project.id} className="bg-white border rounded-2xl overflow-hidden shadow-sm">
          {/* 2. CHANGE THE IMAGE */}
          <div className="h-48 w-full relative bg-gray-200">
             {/* Replace with your actual image path */}
             <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </div>
          
          <div className="p-6">
            <span className="text-xs font-bold text-[#1B2EA6] uppercase">{project.category}</span>
            {/* 3. CHANGE THE NAME */}
            <h3 className="text-xl font-bold text-slate-900 mt-2">{project.title}</h3>
            <p className="text-slate-600 mt-2 text-sm">{project.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}