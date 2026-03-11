import { useState, useRef, useEffect } from 'react';
import { content } from '../../../content/index';
import { useOutsideClick } from '../../../hooks/useOutsideClick';
import './Header.scss';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);

  useOutsideClick(headerRef, () => setMenuOpen(false), menuOpen);

  // Escape key handler
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Body scroll lock
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <header ref={headerRef} className="header">
      <a href="/" className="header__brand">
        Юрист в ОАЭ
      </a>

      <button
        className="header__hamburger"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`header__nav${menuOpen ? ' header__nav--open' : ''}`}>
        {content.nav.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
