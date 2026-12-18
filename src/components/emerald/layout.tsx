import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ChevronDown, Globe2, Menu, X, ArrowRight } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { useLanguage } from './language';
export function Mark({ small = false }: { small?: boolean }) {
  return <svg className={small ? 'brand-symbol small' : 'brand-symbol'} viewBox="0 0 40 44" fill="none" aria-hidden="true"><path d="M20 2 37 12v20L20 42 3 32V12L20 2Z" stroke="currentColor" strokeWidth="1.4"/><path d="m20 9 11 6.5v13L20 35l-11-6.5v-13L20 9Z" stroke="currentColor" strokeWidth="1.4"/><path d="m9 15.5 11 6.6 11-6.6M20 22v13M3 12l6 3.5M37 12l-6 3.5" stroke="currentColor" strokeWidth="1.4"/></svg>;
}
export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const exploration = t.exploration;
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  return <header className="site-header">
    <Link to="/" className="brand" aria-label="Emerald Group"><Mark /><span>EMERALD<span className="brand-sub">GROUP</span></span></Link>
    <nav aria-label={language === 'en' ? 'Main navigation' : 'Navegação principal'} className={menu ? 'main-nav nav-open' : 'main-nav'} onClick={() => setMenu(false)}>
      <Link to="/">{t.group}</Link><Link to="/" hash="ecosystem">{t.ecosystem}</Link><Link to="/" hash="showcases">{exploration.demosNav}</Link><Link to="/" hash="method">{exploration.methodNav}</Link><Link to="/" hash="vision">{t.vision}</Link>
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
  return <section id="contact" className="contact-section" data-reveal><div><span className="eyebrow">{t.contact}</span><h2>{t.contactTitle}</h2></div><div><p>{t.contactDescription}</p><span className="contact-pending">{t.contactPending}</span></div></section>;
}

export function Welcome() {
  const { t, language, setLanguage, intro, enter } = useLanguage();
  if (!intro) return null;
  return <div className="welcome-dock" aria-label={t.welcome}><div><span>{t.welcome}</span><small>{t.select}</small></div><div className="welcome-choices">{(['en', 'pt'] as const).map(value => <button key={value} aria-pressed={language === value} lang={value} onClick={() => setLanguage(value)}>{value === 'en' ? 'ENGLISH' : 'PORTUGUÊS'}</button>)}</div><button className="enter-button" onClick={enter}>{t.enter}<ArrowRight size={15}/></button></div>;
}

export function SiteEffects({ children }: { children: ReactNode }) {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('has-reveal');
    let frame = 0;
    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const updatePointer = () => {
      root.style.setProperty('--cursor-x', `${pointer.x}px`);
      root.style.setProperty('--cursor-y', `${pointer.y}px`);
      document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((element) => {
        const bounds = element.getBoundingClientRect();
        const x = (pointer.x - (bounds.left + bounds.width / 2)) / bounds.width;
        const y = (pointer.y - (bounds.top + bounds.height / 2)) / bounds.height;
        element.style.setProperty('--parallax-x', `${Math.max(-1, Math.min(1, x)) * 7}px`);
        element.style.setProperty('--parallax-y', `${Math.max(-1, Math.min(1, y)) * 7}px`);
      });
      frame = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      root.classList.add('pointer-active');
      if (!frame) frame = requestAnimationFrame(updatePointer);
    };
    const onPointerLeave = () => root.classList.remove('pointer-active');
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? window.scrollY / max : 0;
      root.style.setProperty('--scroll-progress', `${progress}`);
    };
    let revealObserver: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    }

    const observeRevealElements = (node: Node) => {
      if (!(node instanceof HTMLElement)) return;
      if (node.matches('[data-reveal]')) revealObserver?.observe(node);
      node.querySelectorAll('[data-reveal]').forEach((element) => revealObserver?.observe(element));
      if (!revealObserver) {
        if (node.matches('[data-reveal]')) node.classList.add('is-revealed');
        node.querySelectorAll('[data-reveal]').forEach((element) => element.classList.add('is-revealed'));
      }
    };
    document.querySelectorAll('[data-reveal]').forEach((element) => revealObserver?.observe(element));
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach(observeRevealElements));
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      revealObserver?.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
      root.classList.remove('has-reveal');
    };
  }, []);

  return <>
    <div className="cursor-spotlight" aria-hidden="true"/>
    <div className="scroll-progress" aria-hidden="true"/>
    {children}
  </>;
}
