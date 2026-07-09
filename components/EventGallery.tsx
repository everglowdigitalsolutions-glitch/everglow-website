export default function EventGallery() {
  // This is your data list. You can change the titles and image paths here.
  const events = [
    { id: 1, title: "Tech Innovation Conference", image: "/images/event1.jpg" },
    { id: 2, title: "AI Workshop 2026", image: "/images/event2.jpg" },
    { id: 3, title: "Annual Networking Gala", image: "/images/event3.jpg" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {events.map((event) => (
        <div key={event.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300">
          {/* IMAGE AREA */}
          <div className="h-64 w-full bg-gray-200 relative">
            <img 
              src={event.image} 
              alt={event.title} 
              className="w-full h-full object-cover" 
            />
          </div>
          
          {/* TITLE AREA */}
          <div className="p-6">
            <h3 className="text-xl font-bold text-slate-900">{event.title}</h3>
          </div>
        </div>
      ))}
    </div>
  );
}