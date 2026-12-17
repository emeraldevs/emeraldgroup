import { ClientOnly, Link } from '@tanstack/react-router';
import { lazy, Suspense } from 'react';
import { ArrowLeft, ArrowUpRight, Plus } from 'lucide-react';
import { useLanguage } from './language';
import { Contact, Welcome } from './layout';
const Scene = lazy(() => import('./scene'));
export function Company({ company }: { company: 'health' | 'systems' }) {
  const { t } = useLanguage();
  const health = company === 'health';
  const headline = health ? t.healthHeadline : t.systemsHeadline;
  return <main className={`company-page ${company}`}><section className="hero company-hero"><div className="hero-topline"><Link to="/" className="back-link"><ArrowLeft size={14}/>{t.back}</Link><span className="hero-index">{health ? '02' : '03'} / 03</span></div><ClientOnly><Suspense fallback={null}><Scene variant={company}/></Suspense></ClientOnly><div className="hero-copy"><span className="micro-label">{t.part}</span><div className="company-name">EMERALD {company.toUpperCase()}<span>{health ? t.healthLabel : t.systemsLabel}</span></div><h1><span>{headline[0]}</span><span className="hero-accent">{headline[1]}</span></h1><p>{health ? t.healthDescription : t.systemsDescription}</p><a className="primary-button" href="#contact">{t.contact}<ArrowUpRight size={17}/></a></div><Welcome/></section><section className="focus-section"><span className="eyebrow">{t.focusTag}</span><h2>{t.focusTitle}</h2><div className="focus-grid">{(health ? t.healthFocus : t.systemsFocus).map((item,index) => <div key={item}><span>0{index+1}</span><h3>{item}</h3><Plus size={18}/></div>)}</div><Link className="text-button" to={health ? '/systems' : '/health'}>{t.next}<ArrowUpRight size={16}/></Link></section><Contact/></main>;
}
