import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';
import { COMPANY, NAV_LINKS } from '../data/content';

// Partnership is reached via hero/footer/Dresbot — kept out of the header nav.
const HEADER_LINKS = NAV_LINKS.filter((l) => l.to !== '/partnership');

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
        scrolled ? 'border-b border-black/[0.06] bg-cream/90 shadow-card backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3" aria-label="Dresberg Global home">
          <span className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 shadow-glow transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            <img src="/Dresberg.png" alt="" className="h-9 w-9 rounded-md object-contain" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-slate-900">
              DRES<span className="text-black">BERG</span>
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
              Global Limited · {COMPANY.rc}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {HEADER_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive ? 'text-deep' : 'text-slate-600 hover:text-deep'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-coral/15 ring-1 ring-coral/30"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-col items-end justify-center gap-1">
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={COMPANY.selar}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden whitespace-nowrap rounded-full bg-[#3D5A99] px-5 py-2 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#344E85] sm:inline-flex"
            >
              Book Consultation
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full glass text-deep lg:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
          <a
            href={COMPANY.phoneHref}
            className="hidden items-center gap-1.5 text-[13px] font-semibold leading-tight text-slate-600 transition hover:text-[#3D5A99] md:flex"
          >
            <Phone className="h-3.5 w-3.5 text-[#3D5A99]" /> {COMPANY.phoneDisplay}
          </a>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-black/[0.06] bg-cream/95 backdrop-blur-xl lg:hidden"
            aria-label="Mobile"
          >
            <div className="space-y-1 px-4 pb-6 pt-2">
              {HEADER_LINKS.map((link, i) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.3 }}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 font-display text-lg font-semibold ${
                        isActive ? 'bg-coral/10 text-coral-deep' : 'text-deep hover:bg-black/[0.04]'
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#3D5A99] hover:bg-[#344E85] px-4 py-3.5 font-bold text-white"
              >
                <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
