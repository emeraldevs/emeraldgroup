import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ChevronDown, Globe2, Menu, X, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from './language';
export function Mark({ small = false }: { small?: boolean }) {
  return <svg className={small ? 'brand-symbol small' : 'brand-symbol'} viewBox="0 0 40 44" fill="none" aria-hidden="true"><path d="M20 2 37 12v20L20 42 3 32V12L20 2Z" stroke="currentColor" strokeWidth="1.4"/><path d="m20 9 11 6.5v13L20 35l-11-6.5v-13L20 9Z" stroke="currentColor" strokeWidth="1.4"/><path d="m9 15.5 11 6.6 11-6.6M20 22v13M3 12l6 3.5M37 12l-6 3.5" stroke="currentColor" strokeWidth="1.4"/></svg>;
}
export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  return <header className="site-header">
    <Link to="/" className="brand" aria-label="Emerald Group"><Mark /><span>EMERALD<span className="brand-sub">GROUP</span></span></Link>
    <nav aria-label={language === 'en' ? 'Main navigation' : 'Navegação principal'} className={menu ? 'main-nav nav-open' : 'main-nav'} onClick={() => setMenu(false)}>
      <Link to="/">{t.group}</Link><Link to="/" hash="ecosystem">{t.ecosystem}</Link><Link to="/" hash="vision">{t.vision}</Link>
    </nav>
    <div className="header-actions">
      <div className="language-control"><button className="language-toggle" aria-label={t.language} aria-expanded={open} onClick={() => setOpen(!open)}><Globe2 size={14}/><span>{language.toUpperCase()}</span><ChevronDown size={11}/></button>
      {open && <div className="language-options">{(['en', 'pt'] as const).map(value => <button key={value} aria-pressed={language === value} lang={value} onClick={() => { setLanguage(value); setOpen(false); }}>{value === 'en' ? 'English' : 'Português'}{language === value && <span>✓</span>}</button>)}</div>}</div>
      <Link to="/" hash="contact" className="contact-button">{t.contact}<ArrowUpRight size={14}/></Link>
      <button className="mobile-toggle" onClick={() => setMenu(!menu)} aria-label={t.menu} aria-expanded={menu}>{menu ? <X size={20}/> : <Menu size={20}/>}</button>
    </div>
  </header>;
}
export function Footer() {
  const { t } = useLanguage();
  return <footer className="site-footer"><Link to="/" className="footer-brand"><Mark small/> EMERALD GROUP</Link><span>© {new Date().getFullYear()} Emerald Group. {t.rights}</span><span className="footer-position">{t.identity}</span></footer>;
}
export function Contact() {
  const { t } = useLanguage();
  return <section id="contact" className="contact-section"><div><span className="eyebrow">{t.contact}</span><h2>{t.contactTitle}</h2></div><div><p>{t.contactDescription}</p><span className="contact-pending">{t.contactPending}</span></div></section>;
}

export function Welcome() {
  const { t, language, setLanguage, intro, enter } = useLanguage();
  if (!intro) return null;
  return <div className="welcome-dock" aria-label={t.welcome}><div><span>{t.welcome}</span><small>{t.select}</small></div><div className="welcome-choices">{(['en', 'pt'] as const).map(value => <button key={value} aria-pressed={language === value} lang={value} onClick={() => setLanguage(value)}>{value === 'en' ? 'ENGLISH' : 'PORTUGUÊS'}</button>)}</div><button className="enter-button" onClick={enter}>{t.enter}<ArrowRight size={15}/></button></div>;
}
