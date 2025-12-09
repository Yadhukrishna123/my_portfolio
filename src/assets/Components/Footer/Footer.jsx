import React from 'react'

const Footer = () => {
 
     return (
    <footer className="bg-neutral-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 text-center">

        {/* Logo */}
        <div className="flex justify-center items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-emerald-400 flex items-center justify-center text-black font-bold text-lg">
            Y
          </div>
          <h2 className="text-xl font-semibold">YADHU KRISHNA</h2>
        </div>

        {/* Copyright */}
        <p className="text-slate-400 text-sm mb-6">
          © 2025 Yadhu krishna. Made with{" "}
          <span className="text-emerald-400">❤</span> by Full Stack Developer
        </p>

        {/* Footer Links */}
        <div className="flex justify-center gap-8 text-slate-400 text-sm">
          <a href="#hello" className="hover:text-emerald-400 transition">Home</a>
          <a href="#about" className="hover:text-emerald-400 transition">About</a>
          <a href="#services" className="hover:text-emerald-400 transition">Services</a>
          <a href="#portfolio" className="hover:text-emerald-400 transition">Portfolio</a>
          <a href="#contact" className="hover:text-emerald-400 transition">Contact</a>
        </div>

      </div>
    </footer>
  );
  
}

export default Footer