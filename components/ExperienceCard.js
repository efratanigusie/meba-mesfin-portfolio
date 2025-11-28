import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export default function ExperienceCard({ title, period, location, children }) {
  return (
    <div className="relative rounded-2xl p-[2px] overflow-hidden group">
      
      {/* Glowing animated border */}
      <div className="absolute inset-0 bg-gradient-to-r 
            from-purple-500 via-blue-500 to-indigo-500 
            animate-borderGlow opacity-70 
            group-hover:opacity-100 transition duration-700">
      </div>

      {/* Inner card (glass effect) */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="
          relative z-10 
          backdrop-blur-xl 
          bg-white/10 
          border border-white/20 
          rounded-2xl 
          p-6 
          shadow-xl 
          text-white
        "
      >
        <div className="flex justify-between items-start mb-4">
          
          {/* Title + Period + Location */}
          <div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-purple-300" />
              <h3 className="text-lg font-semibold">{title}</h3>
            </div>

            <div className="text-sm text-gray-200 mt-1">
              {period} • {location}
            </div>
          </div>

          {/* Optional button */}
          <div className="text-sm">
            <span className="px-3 py-1 rounded bg-white/10 border border-white/20 text-white/90">
              View
            </span>
          </div>
        </div>

        <div className="text-gray-200 text-sm leading-relaxed">
          {children}
        </div>
      </motion.div>

      {/* Glow Animation Keyframes */}
      <style>{`
        @keyframes borderGlow {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(360deg); }
        }
        .animate-borderGlow {
          animation: borderGlow 6s linear infinite;
        }
      `}</style>

    </div>
  );
}
