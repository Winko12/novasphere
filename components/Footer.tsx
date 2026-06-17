import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-gray-400">
        
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-blue-500" />
          <span className="text-white font-semibold tracking-tight">Novasphere</span>
        </div>

        <p className="text-sm">
          © {new Date().getFullYear()} Novasphere Engineering & IT. All rights reserved.
        </p>

        <div className="flex gap-6 text-sm font-medium">
          <a href="#" className="hover:text-white transition-colors">Facebook</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
        
      </div>
    </footer>
  );
}