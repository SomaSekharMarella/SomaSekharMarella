import { useEffect, useRef, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { FaBars, FaMoon, FaSun, FaTimes } from 'react-icons/fa';

/** In page order, so the active-section lookup below can walk the list. */
const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

/** Keep in step with the collapsed-menu media query in index.css. */
const MENU_QUERY = '(max-width: 1080px)';

/** Last section whose top has passed 40% of the viewport; '' while in the hero. */
function findActiveSection() {
  const { scrollHeight } = document.documentElement;
  if (window.scrollY > 0 && window.innerHeight + window.scrollY >= scrollHeight - 2) {
    return navLinks[navLinks.length - 1].id;
  }
  const line = window.innerHeight * 0.4;
  let active = '';
  for (const { id } of navLinks) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= line) active = id;
  }
  return active;
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  // index.html sets the class before first paint
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
      setActive(findActiveSection());
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const query = window.matchMedia(MENU_QUERY);
    const close = () => setMenuOpen(false);
    query.addEventListener('change', close);
    return () => query.removeEventListener('change', close);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle('dark', nextDark);
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  };

  // Close once keyboard focus moves out of the header
  const handleBlur = (e: FocusEvent<HTMLElement>) => {
    if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false);
  };

  return (
    <motion.header
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -16, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
    >
      <div className="navbar__inner container">
        <a href="#home" className="navbar__brand" onClick={() => setMenuOpen(false)}>
          Soma Sekhar Marella
        </a>
        <nav
          id="primary-nav"
          className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}
          aria-label="Primary"
        >
          {navLinks.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="navbar__link"
              aria-current={active === id ? 'location' : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className="navbar__icon-btn"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {isDark ? <FaSun aria-hidden /> : <FaMoon aria-hidden />}
        </button>
        <button
          ref={menuButton}
          type="button"
          className="navbar__icon-btn navbar__menu-btn"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <FaTimes aria-hidden /> : <FaBars aria-hidden />}
        </button>
      </div>
    </motion.header>
  );
}
