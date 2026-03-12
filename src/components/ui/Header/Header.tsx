import { useState, useRef, useEffect, useCallback } from 'react';
import { useContent, useLanguage } from '../../../context/LanguageContext';
import { useOutsideClick } from '../../../hooks/useOutsideClick';
import { smoothScrollTo } from '../../../utils/smoothScroll';
import './Header.scss';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const content = useContent();
  const { lang, toggleLang } = useLanguage();

  useOutsideClick(wrapperRef, () => setMenuOpen(false), menuOpen);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
    setTimeout(() => smoothScrollTo(href), menuOpen ? 150 : 0);
  }, [menuOpen]);

  return (
    <div ref={wrapperRef}>
      <header className="header">
        <a href="/" className="header__brand">
          {content.brand}
        </a>

        <div className="header__actions">
          <button
            className="header__lang-toggle"
            onClick={toggleLang}
            aria-label={lang === 'ru' ? 'Switch to English' : 'Переключить на русский'}
          >
            {lang === 'ru' ? 'EN' : 'RU'}
          </button>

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
        </div>

        <nav className="header__nav header__nav--desktop">
          <button
            className="header__lang-toggle"
            onClick={toggleLang}
            aria-label={lang === 'ru' ? 'Switch to English' : 'Переключить на русский'}
          >
            {lang === 'ru' ? 'EN' : 'RU'}
          </button>
          {content.nav.links.map((link) => (
            <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
              {link.label}
            </a>
          ))}
        </nav>
      </header>

      {menuOpen && (
        <div className="mobile-menu">
          <nav className="mobile-menu__nav">
            {content.nav.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
