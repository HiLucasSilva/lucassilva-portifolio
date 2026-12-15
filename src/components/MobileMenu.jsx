import { navLinks, WHATSAPP } from "../data";

export const MobileMenu = ({ menuOpen, setMenuOpen }) => (
  <div
    inert={!menuOpen}
    className={`fixed inset-0 z-50 bg-ink/95 backdrop-blur flex flex-col items-center justify-center gap-6 transition-[opacity,visibility] duration-200 ease-out ${
      menuOpen ? "opacity-100 visible" : "opacity-0 invisible"
    }`}
  >
    <button
      type="button"
      onClick={() => setMenuOpen(false)}
      className="absolute top-3 right-4 size-10 grid place-items-center text-3xl"
      aria-label="Fechar menu"
    >
      &times;
    </button>
    {navLinks.map(([label, href]) => (
      <a key={href} href={href} onClick={() => setMenuOpen(false)} className="text-3xl font-semibold">
        {label}
      </a>
    ))}
    <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-4">
      Chamar no WhatsApp
    </a>
  </div>
);
