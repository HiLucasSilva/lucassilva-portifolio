import { useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { navLinks, WHATSAPP } from "../data";

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <nav className="fixed top-0 inset-x-0 z-40 bg-ink/80 backdrop-blur-lg border-b border-line">
      <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 font-mono font-bold">
          <span className="size-8 rounded-full overflow-hidden bg-panel">
            <img src={`${import.meta.env.BASE_URL}logo-LMS.svg`} alt="" className="size-full scale-[1.22]" />
          </span>
          <span>Lucas M<span className="text-accent-soft"> Silva</span></span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm">
          {navLinks.map(([label, href]) => (
            <a key={href} href={href} className="text-gray-400 hover:text-white transition-colors">
              {label}
            </a>
          ))}
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-primary !py-2 !px-4 text-sm">
            <MessageCircle size={16} /> WhatsApp
          </a>
        </div>

        <button
          type="button"
          className="md:hidden size-10 grid place-items-center text-2xl"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          ☰
        </button>
      </div>
    </nav>
  );
};
