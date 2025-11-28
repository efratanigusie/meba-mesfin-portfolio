import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function ContactCard() {
  return (
    <section className="mx-auto px-4 mt-12 w-full max-w-4xl">
      {/* GLOWING BORDER WRAPPER */}
      <div className="relative rounded-2xl p-[2px] overflow-hidden group">
        
        {/* Animated glowing border */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500 
                        animate-borderGlow opacity-70 group-hover:opacity-100 transition duration-700">
        </div>

        {/* Inner card with glass effect */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 backdrop-blur-xl bg-white/10 border border-white/20 
                    rounded-2xl p-10 flex flex-col md:flex-row items-center gap-10"
        >
          {/* LEFT SIDE IMAGE */}
          <div className="w-40 h-40 md:w-48 md:h-48 rounded-2xl overflow-hidden 
                          shadow-xl bg-white/20 backdrop-blur-lg border border-white/30">
            <img
              src="/profile.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
          </div>

          {/* RIGHT SIDE CONTENT */}
          <div className="flex-1 text-center md:text-left text-white">
            <h3 className="text-4xl font-bold mb-6 tracking-wide">Contact Me</h3>

            <div className="space-y-6 text-lg">
              <motion.p whileHover={{ scale: 1.05 }} className="flex md:justify-start justify-center gap-4">
                <Mail className="w-7 h-7 text-purple-300" />
                <span>Mebamesfin16@gmail.com</span>
              </motion.p>

              <motion.p whileHover={{ scale: 1.05 }} className="flex md:justify-start justify-center gap-4">
                <Phone className="w-7 h-7 text-purple-300" />
                <span>+251 995 912 096</span>
              </motion.p>

              <motion.p whileHover={{ scale: 1.05 }} className="flex md:justify-start justify-center gap-4">
                <MapPin className="w-7 h-7 text-purple-300" />
                <span>Addis Ababa, Ethiopia</span>
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Animation Keyframes */}
      <style>{`
        @keyframes borderGlow {
          0% { filter: hue-rotate(0deg); }
          100% { filter: hue-rotate(360deg); }
        }
        .animate-borderGlow {
          animation: borderGlow 6s linear infinite;
        }
      `}</style>
    </section>
  );
}
