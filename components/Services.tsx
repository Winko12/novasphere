"use client";

import { motion } from "framer-motion";
import { Server, ShieldCheck, Wifi, Zap } from "lucide-react";

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
            Our Services
          </h2>
          {/* Burmese Translation */}
          <p className="text-xl md:text-2xl text-blue-400 font-medium mb-6">
            ကျွန်ုပ်တို့၏ ဝန်ဆောင်မှုများ
          </p>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Providing scalable physical and digital infrastructure for modern businesses, mid-range hotels, and large facilities.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* Card 1: IT & Network Engineering */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group relative p-8 md:p-10 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Server className="w-32 h-32 text-blue-400" />
            </div>
            
            <div className="relative z-10">
              <div className="w-14 h-14 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-8 border border-blue-500/30">
                <Wifi className="w-7 h-7 text-blue-400" />
              </div>
              
              <h3 className="text-2xl font-bold mb-2">System & IT Engineering</h3>
              <p className="text-lg text-blue-300 mb-6 font-medium">စနစ်နှင့် အိုင်တီ နည်းပညာ</p>
              
              <p className="text-gray-400 mb-8 leading-relaxed">
                Enterprise-grade network routing, secure Wi-Fi deployment for hotels, and robust server setups designed for zero downtime.
              </p>
              
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-blue-400" />
                  <span>Network Security & Firewalls</span>
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-blue-400" />
                  <span>Hotel Wi-Fi Infrastructure</span>
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-blue-400" />
                  <span>Server Rack Configuration</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Card 2: Electrical Engineering */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="group relative p-8 md:p-10 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Zap className="w-32 h-32 text-orange-400" />
            </div>
            
            <div className="relative z-10">
              <div className="w-14 h-14 bg-orange-500/20 rounded-2xl flex items-center justify-center mb-8 border border-orange-500/30">
                <Zap className="w-7 h-7 text-orange-400" />
              </div>
              
              <h3 className="text-2xl font-bold mb-2">Electrical Engineering</h3>
              <p className="text-lg text-orange-300 mb-6 font-medium">လျှပ်စစ် အင်ဂျင်နီယာပိုင်းဆိုင်ရာ</p>
              
              <p className="text-gray-400 mb-8 leading-relaxed">
                Precision structured cabling, power distribution, and safe electrical integration for large buildings and server rooms.
              </p>
              
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-orange-400" />
                  <span>Structured Cabling Systems</span>
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-orange-400" />
                  <span>Power Distribution & Management</span>
                </li>
                <li className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-orange-400" />
                  <span>Smart Building Integration</span>
                </li>
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}