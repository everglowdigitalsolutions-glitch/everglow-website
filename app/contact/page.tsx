'use client';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex flex-col items-center justify-center px-4 py-12">
      {/* Header Section */}
      <div className="text-center max-w-2xl mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#3b82f6] tracking-tight mb-4">
          Contact Us
        </h1>
        <p className="text-slate-400 text-base md:text-lg leading-relaxed">
          Book a meeting with our team for a free consultation. We're ready to provide custom advice and strategies for your business.
        </p>
      </div>

      {/* Form Card Container */}
      <div className="w-full max-w-xl bg-[#0b1329] border border-slate-800 rounded-xl p-8 shadow-2xl">
        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              className="w-full bg-[#111c40] border border-slate-700/60 rounded-md px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              className="w-full bg-[#111c40] border border-slate-700/60 rounded-md px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          {/* Message Field */}
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              placeholder="Tell us about your project..."
              className="w-full bg-[#111c40] border border-slate-700/60 rounded-md px-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#1d4ed8] hover:bg-blue-600 text-white font-semibold py-3.5 px-4 rounded-md shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-[#0b1329] transition-all"
          >
            Let's Create It
          </button>
        </form>
      </div>
    </div>
  );
}