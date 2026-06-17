"use client";

import { motion } from "framer-motion";

// This is your project data. You can easily add more projects here later!
const projects = [
  {
    id: 1,
    title: "Mid-Range Hotel Network",
    burmeseTitle: "ဟိုတယ် ကွန်ရက်ချိတ်ဆက်မှု စနစ်",
    category: "IT & Networking",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2000&auto=format&fit=crop", // Server rack photo
  },
  {
    id: 2,
    title: "Commercial Building Wiring",
    burmeseTitle: "အဆောက်အဦး လျှပ်စစ်သွယ်တန်းခြင်း",
    category: "Electrical Engineering",
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=2000&auto=format&fit=crop", // Electrical panel/wiring photo
  },
  {
    id: 3,
    title: "Server Room Setup",
    burmeseTitle: "ဆာဗာစနစ် တပ်ဆင်ခြင်း",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=2000&auto=format&fit=crop", // Cables/Networking photo
  },
  {
    id: 4,
    title: "Smart Office Integration",
    burmeseTitle: "ရုံးခန်းတွင်း အဆင့်မြင့်နည်းပညာ တပ်ဆင်ခြင်း",
    category: "IT & Electrical",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000&auto=format&fit=crop", // Modern office photo
  }
];

export default function Portfolio() {
  return (
    <section id="work" className="py-32 px-6 relative z-10 bg-black/50">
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
            Our Work
          </h2>
          <p className="text-xl md:text-2xl text-blue-400 font-medium mb-6">
            ကျွန်ုပ်တို့၏ လက်ရာများ
          </p>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A showcase of our recent deployments, from clean server racks to complete building infrastructure.
          </p>
        </motion.div>

        {/* Portfolio Grid (Apple Bento Box Style) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer"
            >
              {/* Background Image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out group-hover:scale-110"
                style={{ backgroundImage: `url(${project.image})` }}
              />
              
              {/* Dark Gradient Overlay (Makes text readable) */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Text Content (Slides up slightly on hover) */}
              <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold tracking-wider text-blue-400 uppercase bg-blue-500/10 backdrop-blur-md rounded-full border border-blue-500/20">
                  {project.category}
                </span>
                <h3 className="text-2xl font-bold text-white mb-1">
                  {project.title}
                </h3>
                <p className="text-gray-300 font-medium">
                  {project.burmeseTitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}