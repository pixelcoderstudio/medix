import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUp, CalendarDays, HeartPulse, Menu, Search, X } from "lucide-react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ThemeToggle } from "./UI";
import { useApp } from "../context/AppContext";

const navItems = [
  ["Home", "/"], ["About", "/about"], ["Departments", "/departments"], ["Doctors", "/doctors"],
  ["Services", "/services"], ["Facilities", "/facilities"], ["Blog", "/journal"], ["Contact", "/contact"],
];

function ScrollUtilities() {
  const [showTop, setShowTop] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 130, damping: 26, mass: 0.35 });

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 620);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <>
    <motion.div className="scroll-progress" style={{ scaleX: progressScale }} aria-hidden="true" />
    <AnimatePresence>
      {showTop && <motion.button
        type="button"
        className="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        initial={{ opacity: 0, y: 16, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.92 }}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.94 }}
      >
        <ArrowUp size={18} />
      </motion.button>}
    </AnimatePresence>
  </>;
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const location = useLocation();
  const navigate = useNavigate();
  const { notify } = useApp();

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!query.trim()) { notify("Enter a doctor, service or topic to search.", "info"); return; }
    navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
  };

  return <>
    <ScrollUtilities />
    <div className="topline"><div className="container topline-inner"><span><span className="topline-dot" /> Independent sample hospital template <b>·</b> Your Health. Our Priority.</span><div><Link to="/faq">Help & FAQs</Link><span className="topline-divider" /><Link to="/login">Patient demo</Link></div></div></div>
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label="Medix home"><span className="brand-symbol"><HeartPulse size={24} strokeWidth={1.8} /></span><span className="brand-name">medix<small>Your Health. Our Priority.</small></span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">{navItems.map(([label, path]) => <NavLink end={path === "/"} key={path} to={path} className={({ isActive }) => (path === "/" ? isActive : isActive || location.pathname.startsWith(path)) ? "nav-active" : ""}>{label}</NavLink>)}</nav>
        <div className="header-actions">
          <button type="button" className={`search-trigger ${searchOpen ? "search-active" : ""}`} onClick={() => setSearchOpen((open) => !open)} aria-label="Search the website">{searchOpen ? <X size={19} /> : <Search size={19} />}</button>
          <ThemeToggle />
          <Link to="/appointment" className="button header-book"><CalendarDays size={17} /> <span>Book appointment</span></Link>
          <button type="button" className="mobile-menu-trigger" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close menu" : "Open menu"}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </div>
      <AnimatePresence>
        {searchOpen && <motion.form className="search-panel" onSubmit={submitSearch} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}><div className="container search-panel-inner"><Search size={20} /><input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search doctors, departments and services..." aria-label="Search Medix" /><button type="submit" className="button">Search <ArrowRight size={16} /></button></div></motion.form>}
      </AnimatePresence>
      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>{navItems.map(([label, path]) => <Link key={path} to={path} onClick={() => setMenuOpen(false)}>{label}<ArrowRight size={16} /></Link>)}<Link to="/dashboard" onClick={() => setMenuOpen(false)}>Patient dashboard<ArrowRight size={16} /></Link><Link to="/packages" onClick={() => setMenuOpen(false)}>Health packages<ArrowRight size={16} /></Link></motion.nav>}
      </AnimatePresence>
    </header>
  </>;
}

export function Footer() {
  return <footer className="site-footer">
    <div className="container footer-main">
      <div className="footer-brand-col"><Link to="/" className="brand brand-inverse"><span className="brand-symbol"><HeartPulse size={24} /></span><span className="brand-name">medix<small>Your Health. Our Priority.</small></span></Link><p>Thoughtful care, clear information and a better experience at every step. A flexible healthcare template for your next project.</p><Link className="footer-contact-link" to="/contact">Talk to our team <ArrowRight size={16} /></Link></div>
      <div className="footer-links"><strong>Explore</strong><Link to="/about">About us</Link><Link to="/departments">Departments</Link><Link to="/doctors">Find a doctor</Link><Link to="/services">Our services</Link></div>
      <div className="footer-links"><strong>Patient resources</strong><Link to="/appointment">Request appointment</Link><Link to="/packages">Health packages</Link><Link to="/journal">Health journal</Link><Link to="/faq">FAQs & emergency</Link></div>
      <div className="footer-contact"><strong>Get in touch</strong><span>Address details to be customized</span><a href="tel:+10000000000">+1 (000) 000-0000</a><a href="mailto:hello@yourhospital.com">hello@yourhospital.com</a><small>Sample contact information. Replace before launch.</small></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Medix. Demo template content.</span><div><Link to="/login">Demo sign in</Link><Link to="/contact">Privacy & terms</Link></div><span>Designed by <strong>PixelCoderStudio at Megamart.</strong></span></div>
  </footer>;
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return <><a href="#main-content" className="skip-link">Skip to content</a><Navbar /><main id="main-content">{children}</main><Footer /></>;
}