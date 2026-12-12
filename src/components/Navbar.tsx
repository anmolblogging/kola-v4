import { useState } from "react";
import { X, Menu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import logo from "/Kola.jpg";

const avatarImg = "/logos/kola-logo.png";

const navLinks = [
  { label: "About", to: "/about", type: "link" },
  { label: "Services", to: "/services", type: "link" },
  { label: "Our Work", to: "/projects", type: "link" },
  { label: "Blogs", to: "/blogs", type: "link" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>

      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-[calc(100%-48px)] lg:w-auto">
        <motion.div
          animate={{ padding: "10px 18px" }}
          transition={{ type: "spring", stiffness: 200, damping: 25 }}
          className="
            flex items-center justify-between gap-6
            backdrop-blur-xl
            bg-[#FAF9F6]/92
            border border-foreground/[0.1]
            shadow-[0_2px_16px_rgba(20,20,19,0.06)]
            rounded-full
          "
        >
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-2.5 text-sm font-medium">
            <img src={logo} alt="" className="w-8 h-8 rounded-full object-cover" />
            <img src={avatarImg} alt="Kola" className="w-16 h-8 object-contain brightness-0 opacity-90" />
          </Link>

          {/* DESKTOP LINKS */}
          <motion.div className="hidden lg:flex items-center gap-7 overflow-hidden">
            {navLinks.map((link) =>
              link.type === "hash" ? (
                <HashLink
                  key={link.label}
                  to={link.to}
                  smooth
                  className="text-sm text-foreground/75 hover:text-foreground transition"
                >
                  {link.label}
                </HashLink>
              ) : (
                <Link
                  key={link.label}
                  to={link.to}
                  className="text-sm text-foreground/75 hover:text-foreground transition"
                >
                  {link.label}
                </Link>
              )
            )}
          </motion.div>

          {/* CONTACT */}
          <div className="hidden lg:inline-flex">
            <Link
              to="/contact"
              className="rounded-full bg-kola text-white px-5 py-2 text-sm font-medium whitespace-nowrap hover:bg-kola-hover transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* MOBILE & TABLET BUTTON */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden flex items-center justify-center w-10 h-10 -mr-1"
          >
            {mobileOpen ? <X size={22} strokeWidth={1.75} /> : <Menu size={22} strokeWidth={1.75} />}
          </button>
        </motion.div>

        {/* MOBILE & TABLET MENU */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-40"
                onClick={() => setMobileOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8, scale: 0.97 }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                className="lg:hidden absolute left-0 right-0 mt-2 bg-white border border-black/8 shadow-[0_8px_32px_rgba(0,0,0,0.10)] rounded-2xl overflow-hidden z-50"
              >
                <div className="flex flex-col px-5 py-3">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.04 }}
                    >
                      {link.type === "hash" ? (
                        <HashLink
                          to={link.to}
                          smooth
                          onClick={() => setMobileOpen(false)}
                          className="block py-3 text-[15px] text-black/70 hover:text-black border-b border-black/5"
                        >
                          {link.label}
                        </HashLink>
                      ) : (
                        <Link
                          to={link.to}
                          onClick={() => setMobileOpen(false)}
                          className="block py-3 text-[15px] text-black/70 hover:text-black border-b border-black/5"
                        >
                          {link.label}
                        </Link>
                      )}
                    </motion.div>
                  ))}
                </div>

                <div className="px-5 pb-5 pt-1">
                  <Link
                    to="/contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center rounded-full bg-kola text-white py-3 text-sm font-medium w-full hover:bg-kola-hover transition-colors"
                  >
                    Contact
                  </Link>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;