import Image from "next/image";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero py-20">
      <div className="container-xl px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* LEFT SIDE TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-extrabold mb-4 text-white tracking-wide">
            MEBA MESFIN
          </h1>

          <p className="text-xl kv mb-6 text-gray-300 leading-relaxed">
            Host and Customer Service — Highly motivated graduate in Applied Chemistry<br />
            with experience in customer service, reception, and sales.
          </p>

          <div className="flex gap-4">

            {/* DOWNLOAD CV BUTTON */}
            <motion.a
              href="/cv/meba-mesfin-cv.pdf"
              download="Meba-Mesfin-CV.pdf"
              whileHover={{ scale: 1.1 }}
              className="px-6 py-3 bg-purple-600/80 hover:bg-purple-700 rounded-xl 
                         shadow-lg text-white font-semibold tracking-wide
                         border border-white/10"
            >
              Download CV
            </motion.a>

            <a className="kv self-center text-white/80 hover:text-white" href="contact">
              Contact
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative w-72 h-72">

            {/* Glowing border */}
            <div className="absolute inset-0 rounded-full p-[3px] bg-gradient-to-r 
                            from-purple-500 via-blue-500 to-indigo-500 animate-borderGlow"></div>

            {/* Glass profile image */}
            <div className="absolute inset-0 rounded-full overflow-hidden 
                            backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl">
              <img
                src="/profile.jpg"
                alt="profile"
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Glow animation keyframes */}
          <style>{`
            @keyframes borderGlow {
              0% { filter: hue-rotate(0deg); }
              100% { filter: hue-rotate(360deg); }
            }
            .animate-borderGlow {
              animation: borderGlow 6s linear infinite;
            }
          `}</style>
        </motion.div>

      </div>
    </section>
  );
}
