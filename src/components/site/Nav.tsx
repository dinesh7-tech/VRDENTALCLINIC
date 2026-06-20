import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { to: "/", hash: "story", label: "Clinic" },
  { to: "/", hash: "services", label: "Services" },
  { to: "/", hash: "why", label: "Why Us" },
  { to: "/", hash: "gallery", label: "Gallery" },
  { to: "/", hash: "book", label: "Book" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6">
          <div
            className={`flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
              scrolled || isOpen
                ? "glass shadow-soft"
                : "bg-transparent"
            }`}
          >
            <Link to="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary text-primary-foreground font-mosquich text-xl">
                V
              </span>
              <span className="block font-mosquich text-[20px] sm:text-[24px] tracking-tight leading-none">
                V.R. Dental Care
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-7 text-sm text-ink-soft">
              {links.map((l) => (
                <Link key={l.hash} to={l.to as any} hash={l.hash} className="hover:text-ink transition">
                  {l.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <Link
                to="/"
                hash="book"
                onClick={() => setIsOpen(false)}
                className="magnetic-btn rounded-full bg-primary px-4 py-2 sm:px-5 sm:py-2.5 text-xs sm:text-sm text-primary-foreground hover:shadow-glow"
              >
                Book Visit
              </Link>
              
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex md:hidden h-9 w-9 items-center justify-center rounded-full bg-primary/5 hover:bg-primary/10 transition text-ink"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background/98 backdrop-blur-lg md:hidden pt-28 px-6 flex flex-col justify-between pb-10"
          >
            <div className="flex flex-col gap-6 text-2xl font-display text-ink mt-8">
              {links.map((l, idx) => (
                <motion.div
                  key={l.hash}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  <Link
                    to={l.to as any}
                    hash={l.hash}
                    onClick={() => setIsOpen(false)}
                    className="hover:text-ink-soft transition block border-b border-border pb-4"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col gap-4 text-center"
            >
              <Link
                to="/"
                hash="book"
                onClick={() => setIsOpen(false)}
                className="w-full rounded-full bg-primary py-4 text-sm font-semibold text-primary-foreground shadow-glow"
              >
                Book Visit
              </Link>
              <p className="text-xs text-ink-soft">
                © {new Date().getFullYear()} V.R. Dental Care. All rights reserved.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
