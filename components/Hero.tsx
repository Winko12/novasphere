"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Subtle background gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 rounded-full blur-[120px] -z-10" />

      <div className="max-w-4xl mx-auto px-6 text-center z-10 mt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl font-bold tracking-tighter mb-6"
        >
          Intelligent Networks. <br className="hidden md:block"/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-600">
            Powerful Infrastructure.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
        >
          Novasphere bridges electrical engineering with enterprise IT. <br/>
          <span className="text-blue-400 font-medium text-base md:text-lg mt-2 inline-block">
            အဆင့်မြင့် နည်းပညာနှင့် လျှပ်စစ်ပိုင်းဆိုင်ရာ အင်ဂျင်နီယာ ဝန်ဆောင်မှု
          </span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <a 
            href="#services"
            className="inline-block border border-white/20 bg-white/5 backdrop-blur-sm text-white px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors"
          >
            Explore Our Services
          </a>
        </motion.div>
      </div>
    </section>
  );
}