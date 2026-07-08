"use client";

import { motion } from "framer-motion";
import { Server, Zap, Users, Award } from "lucide-react";

const stats = [
  {
    icon: Server,
    value: "50+",
    label: "Projects Completed",
    burmeseLabel: "ပြီးစီးသော ပရိုဂျက်များ",
    color: "blue"
  },
  {
    icon: Zap,
    value: "100%",
    label: "Client Satisfaction",
    burmeseLabel: "ဖောက်သည် ကျေနပ်မှု",
    color: "orange"
  },
  {
    icon: Users,
    value: "30+",
    label: "Happy Clients",
    burmeseLabel: "ကျေနပ်သော ဖောက်သည်များ",
    color: "purple"
  },
  {
    icon: Award,
    value: "5+",
    label: "Years Experience",
    burmeseLabel: "အတွေ့အကြုံနှစ်များ",
    color: "green"
  }
];

const colorClasses = {
  blue: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  orange: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  purple: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  green: "bg-green-500/20 text-green-400 border-green-500/30"
};

export default function Stats() {
  return (
    <section className="py-20 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card rounded-2xl p-6 text-center hover:bg-white/5 transition-colors"
            >
              <div className={`w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center border ${colorClasses[stat.color as keyof typeof colorClasses]}`}>
                <stat.icon className="w-7 h-7" aria-hidden="true" />
              </div>
              <p className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</p>
              <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
              <p className="text-xs text-blue-300">{stat.burmeseLabel}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
