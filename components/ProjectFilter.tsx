"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

const allProjects = [
  {
    id: 1,
    title: "Mid-Range Hotel Network",
    burmeseTitle: "ဟိုတယ် ကွန်ရက်ချိတ်ဆက်မှု စနစ်",
    category: "IT & Networking",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Commercial Building Wiring",
    burmeseTitle: "အဆောက်အဦး လျှပ်စစ်သွယ်တန်းခြင်း",
    category: "Electrical Engineering",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Server Room Setup",
    burmeseTitle: "ဆာဗာစနစ် တပ်ဆင်ခြင်း",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Smart Office Integration",
    burmeseTitle: "ရုံးခန်းတွင်း အဆင့်မြင့်နည်းပညာ တပ်ဆင်ခြင်း",
    category: "IT & Electrical",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Data Center Cooling System",
    burmeseTitle: "ဒေတာစင်တာ အအေးပေးစနစ်",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1558494949-ef2a4f9b3584?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Network Security Implementation",
    burmeseTitle: "ကွန်ရက်လုံခြုံရေး တပ်ဆင်ခြင်း",
    category: "IT & Networking",
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2000&auto=format&fit=crop",
  },
];

const categories = ["All", "IT & Networking", "Electrical Engineering", "Infrastructure", "IT & Electrical"];

export default function ProjectFilter() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? allProjects 
    : allProjects.filter(project => project.category === activeCategory);

  return (
    <section id="work" className="py-32 px-6 relative z-10 bg-black/50">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-3">
            Our Work
          </h2>
          <p className="text-xl md:text-2xl text-blue-400 font-medium mb-6">
            ကျွန်ုပ်တို့၏ လက်ရာများ
          </p>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10">
            A showcase of our recent deployments, from clean server racks to complete building infrastructure.
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === category
                    ? "bg-white text-black"
                    : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
                }`}
                aria-pressed={activeCategory === category}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative h-[350px] rounded-3xl overflow-hidden cursor-pointer"
              >
                {/* Background Image */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-110"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
                
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Text Content */}
                <div className="absolute bottom-0 left-0 p-6 w-full translate-y-2 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                  <span className="inline-block px-3 py-1 mb-3 text-xs font-semibold tracking-wider text-blue-400 uppercase bg-blue-500/10 backdrop-blur-md rounded-full border border-blue-500/20">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-1">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 font-medium text-sm">
                    {project.burmeseTitle}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
}
