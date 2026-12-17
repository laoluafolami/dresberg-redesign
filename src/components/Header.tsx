import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, MessageCircle, Mail } from 'lucide-react';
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
      <div className="mx-auto flex h-[84px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="group flex items-center gap-3.5" aria-label="Dresberg Global home">
          <span className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-sky-400 via-sky-500 to-[#3D5A99] shadow-glow ring-2 ring-white/70 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            <img src="/Dresberg.png" alt="" className="h-12 w-12 rounded-lg object-contain drop-shadow-sm" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-[22px] font-extrabold tracking-tight text-deep">
              DRESBERG
            </span>
            <span className="block text-[10px] font-bold uppercase tracking-[0.28em] text-slate-500">
              Global Limited
            </span>
            <span className="mt-1 inline-flex items-center rounded-full bg-sky-500/15 px-2 py-px text-[9px] font-extrabold uppercase tracking-[0.14em] text-[#3D5A99] ring-1 ring-sky-500/30">
              {COMPANY.rc}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary">
          {HEADER_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `relative rounded-full px-3 py-2 text-sm font-semibold transition-colors xl:px-4 ${
                  isActive ? 'text-deep' : 'text-slate-600 hover:bg-sky-500/10 hover:text-deep'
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

        <div className="flex items-center gap-3 xl:gap-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={COMPANY.selar}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden whitespace-nowrap rounded-full bg-[#3D5A99] px-4 py-2.5 text-sm font-bold text-white shadow-md shadow-[#3D5A99]/30 transition hover:-translate-y-px hover:bg-[#344E85] hover:shadow-lg hover:shadow-[#3D5A99]/40 sm:inline-flex xl:px-5"
            >
              Book Consultation
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full glass text-deep xl:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
          <div className="hidden flex-col items-end gap-1 md:flex">
            <div className="flex items-center gap-2">
              <a
                href={COMPANY.phoneHref}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-sky-100 px-3.5 py-2 text-sm font-bold text-[#1A2456] ring-1 ring-sky-300/60 transition hover:bg-sky-200/80"
                aria-label={`Call us on ${COMPANY.phoneDisplay}`}
              >
                <Phone className="h-3.5 w-3.5 text-[#3D5A99]" /> {COMPANY.phoneDisplay}
              </a>
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white shadow-sm ring-1 ring-[#1FA855]/50 transition hover:brightness-105"
                aria-label="Call or chat with us on WhatsApp"
                title="Call or chat on WhatsApp"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap pr-1 text-xs font-semibold text-slate-600 transition hover:text-deep"
              aria-label={`Email us at ${COMPANY.email}`}
            >
              <Mail className="h-3.5 w-3.5 text-[#3D5A99]" /> {COMPANY.email}
            </a>
          </div>
        </div>
      </div>
      <div className={`h-[3px] bg-gradient-to-r from-sky-400 via-[#3D5A99] to-sky-300 transition-opacity duration-500 ${scrolled ? 'opacity-90' : 'opacity-40'}`} aria-hidden />

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-black/[0.06] bg-cream/95 backdrop-blur-xl xl:hidden"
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
              <div className="mt-3 grid grid-cols-2 gap-2">
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-xl bg-sky-100 px-3 py-3 text-sm font-bold text-[#1A2456] ring-1 ring-sky-300/60"
                  aria-label={`Call us on ${COMPANY.phoneDisplay}`}
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#3D5A99]" /> Call us
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-sky-100 px-3 py-3 text-sm font-bold text-[#1A2456] ring-1 ring-sky-300/60"
                  aria-label={`Email us at ${COMPANY.email}`}
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#3D5A99]" /> Email us
                </a>
              </div>
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#3D5A99] hover:bg-[#344E85] px-4 py-3.5 font-bold text-white"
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
