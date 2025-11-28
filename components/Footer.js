export default function Footer() {
  return (
    <footer className="mt-28 py-12 backdrop-blur-xl bg-white/5 border-t border-white/10">
      <div className="container-xl px-4 text-center text-white/70 tracking-wide">
        © {new Date().getFullYear()} Meba Mesfin • Built with Next.js & Tailwind CSS
      </div>
    </footer>
  );
}
