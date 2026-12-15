import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { MobileMenu } from "./components/MobileMenu";
import { Home } from "./components/sections/Home";
import { About } from "./components/sections/About";
import { Projects } from "./components/sections/Projects";
import { Contact } from "./components/sections/Contact";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-svh bg-ink text-gray-100">
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Home />
        <About />
        <Projects />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-center font-mono text-xs text-gray-500">
        © 2026 Lucas M Silva · Cataguases, MG
      </footer>
    </div>
  );
}

export default App;
