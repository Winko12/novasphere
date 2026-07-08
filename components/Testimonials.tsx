"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Kyaw Min",
    role: "Hotel Manager",
    company: "Golden Palace Hotel",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    text: "Novasphere transformed our hotel's network infrastructure. The Wi-Fi coverage is now perfect across all floors, and our guests are extremely satisfied.",
    burmeseText: "Novasphere က ကျွန်ုပ်တို့ဟိုတယ်၏ ကွန်ရက်အခြေခံအဆောက်အအုံကို အသွင်ပြောင်းလဲစေခဲ့သည်။"
  },
  {
    id: 2,
    name: "Su Su Nway",
    role: "IT Director",
    company: "Yangon Tech Solutions",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    text: "Professional team with exceptional technical expertise. They delivered our server room setup on time and within budget.",
    burmeseText: "ကျွမ်းကျင်မှုမြင့်မားသော အဖွဲ့နှင့် အချိန်မီ ပြီးစီးစေခဲ့သည်။"
  },
  {
    id: 3,
    name: "Aung Ko",
    role: "Building Owner",
    company: "Mingalar Commercial Center",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    text: "The electrical engineering work was impeccable. Safety standards were exceeded, and the smart building integration works flawlessly.",
    burmeseText: "လျှပ်စစ်အင်ဂျင်နီယာအလုံးသည် အလွန်ကောင်းမွန်ခဲ့သည်။"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 px-6 relative z-10 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent">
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
            What Our Clients Say
          </h2>
          <p className="text-xl md:text-2xl text-blue-400 font-medium mb-6">
            ကျွန်ုပ်တို့၏ ဖောက်သည်များ၏ အမြင်များ
          </p>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Trusted by businesses across Myanmar for delivering excellence in engineering and IT solutions.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="glass-card rounded-3xl p-8 hover:bg-white/5 transition-colors"
            >
              {/* Rating Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-blue-500/30 mb-4" />

              {/* Testimonial Text */}
              <p className="text-gray-300 mb-4 leading-relaxed">
                "{testimonial.text}"
              </p>
              <p className="text-blue-300 mb-6 text-sm">
                {testimonial.burmeseText}
              </p>

              {/* Client Info */}
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-blue-500/20"
                  loading="lazy"
                />
                <div>
                  <h4 className="font-semibold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}, {testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
