"use client";
import Header from "../components/Header";
import { motion } from "framer-motion";
import { UserRound, Sparkles } from "lucide-react";

export default function About() {
  return (
    <div>
      <Header />

      <section className="container mx-auto px-4 mt-16">
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-extrabold mb-8 flex items-center gap-3"
        >
          <Sparkles className="text-purple-400" size={28} />
          About Me
        </motion.h2>

        {/* Main Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl p-[2px] bg-gradient-to-r from-purple-500/40 via-blue-500/40 to-purple-500/40 animate-glow"
        >
          {/* Glowing animated border */}
          <style jsx>{`
            .animate-glow {
              animation: glow 4s infinite linear;
            }
            @keyframes glow {
              0% {
                filter: hue-rotate(0deg);
              }
              100% {
                filter: hue-rotate(360deg);
              }
            }
          `}</style>

          {/* Glass Card Content */}
          <div className="backdrop-blur-xl bg-white/10 rounded-2xl p-8 flex flex-col md:flex-row items-center gap-10 shadow-lg">
            
            {/* LEFT IMAGE */}
            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-44 h-44 rounded-xl overflow-hidden border border-white/20 shadow-xl bg-white/5"
            >
              <img
                src="/your-image.png"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* RIGHT TEXT */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="flex-1"
            >
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <UserRound className="text-purple-300" />
                Who I Am
              </h3>

              <p className="text-gray-200 leading-7 text-lg">
                Motivated and hardworking graduate in Applied Chemistry with strong
                academic achievements and professional experience in customer service,
                reception, and sales. Skilled in communication, problem-solving, and
                client relations — always eager to learn, grow, and contribute to a
                dynamic organization.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
