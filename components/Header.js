import Link from "next/link";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">
      <div className="py-6 container-xl px-4 flex items-center justify-between">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 
                          flex items-center justify-center text-white/90 font-bold shadow-lg">
            M
          </div>
          <div className="text-sm kv tracking-widest text-white/80">MEBA MESFIN</div>
        </motion.div>

        {/* Navigation */}
        <nav className="space-x-8 text-sm kv text-white/80">
          {["Home", "About", "Experience",  "Contact"].map((item) => (
            <motion.span
              key={item}
              whileHover={{ scale: 1.08, color: "#ffffff" }}
              className="cursor-pointer hover:text-white transition"
            >
              <Link href={`/${item === "Home" ? "" : item.toLowerCase()}`}>{item}</Link>
            </motion.span>
          ))}
        </nav>

      </div>
    </header>
  );
}
