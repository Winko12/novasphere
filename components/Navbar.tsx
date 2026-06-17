"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react"; // A cool icon representing electrical/networking
import Link from "next/link";

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // Apple-style spring ease
      className="fixed top-0 left-0 right-0 z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-2 group">
          <Zap className="w-6 h-6 text-white group-hover:text-blue-400 transition-colors" />
          <span className="text-xl font-semibold tracking-tight">Novasphere</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-400">
          <Link href="#services" className="hover:text-white transition-colors">Services</Link>
          <Link href="#work" className="hover:text-white transition-colors">Our Work</Link>
          <Link href="#contact" className="hover:text-white transition-colors">Contact</Link>
        </div>

        {/* Call to Action */}
        <Link 
          href="#contact"
          className="bg-white text-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-gray-200 transition-colors"
        >
          Start a Project
        </Link>
      </div>
    </motion.nav>
  );
}