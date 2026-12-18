import { createFileRoute, Link, ClientOnly } from '@tanstack/react-router';
import { lazy, Suspense } from 'react';
import { ArrowRight, ArrowUpRight, ArrowDown, Plus, Activity, Layers3 } from 'lucide-react';
import { useLanguage } from '@/components/emerald/language';
import { Contact, Welcome } from '@/components/emerald/layout';
import { HomeExploration } from '@/components/emerald/showcase';
const Scene = lazy(() => import('@/components/emerald/scene'));
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Emerald Group — Venture Building Group' },
    { name: 'description', content: 'Building Businesses. Engineering Technology. Discover the Emerald Group technology and venture building ecosystem.' },
    { property: 'og:title', content: 'Emerald Group — Venture Building Group' },
    { property: 'og:description', content: 'A technology group dedicated to building, developing and advancing technology-driven businesses.' },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] }), component: Index,
});
function Index() {
  const { t } = useLanguage();
  return <main>
    <section className="hero">
      <div className="hero-topline"><span className="eyebrow"><i className="status-dot"/>{t.identity}</span><span className="hero-index">01 / 03</span></div>
      <ClientOnly fallback={<div className="scene-fallback"/>}><Suspense fallback={<div className="scene-fallback"/>}><Scene /></Suspense></ClientOnly>
      <div className="hero-copy"><span className="micro-label">{t.eyebrow}</span><h1><span>{t.headline[0]}</span><span className="hero-accent">{t.headline[1]}</span></h1><p>{t.description}</p><p className="hero-experience">{t.experience}</p>
      <div className="hero-links"><a href="#ecosystem" className="primary-button">{t.explore}<ArrowUpRight size={17}/></a><a href="#vision" className="text-button">{t.discover}<ArrowRight size={16}/></a></div></div>
      <Link to="/health" className="scene-label label-health"><span className="label-dot"/><span>EMERALD HEALTH<small>{t.healthLabel}</small></span><Plus size={12}/></Link>
      <Link to="/systems" className="scene-label label-systems"><span className="label-dot"/><span>EMERALD SYSTEMS<small>{t.systemsLabel}</small></span><Plus size={12}/></Link>
      <Welcome/>
      <div className="hero-bottom"><a href="#ecosystem"><ArrowDown size={13}/>{t.scroll}</a><span>EMERALD GROUP <span className="muted-separator">/</span> {t.identity}</span><span className="coordinate">EST. / EMERALD GROUP</span></div>
    </section>
    <section id="ecosystem" className="ecosystem-section" data-reveal><div className="section-heading"><div><span className="eyebrow">{t.ecosystemTag}</span><h2>{t.ecosystemTitle}</h2></div><span className="section-number">02 — {t.ecosystem.toUpperCase()}</span></div>
      <p className="section-intro">{t.ecosystemDescription}</p>
      <div className="company-grid">{(['health','systems'] as const).map((company, index) => <Link to={company === 'health' ? '/health' : '/systems'} className={`company-card card-${company}`} data-parallax key={company}><div className="company-card-top"><span className="company-icon">{company === 'health' ? <Activity size={24}/> : <Layers3 size={24}/>}</span><span className="card-index">0{index+1}</span><ArrowUpRight className="card-arrow" size={21}/></div><div className="card-content"><span className="micro-label">{company === 'health' ? t.healthLabel : t.systemsLabel}</span><h3>EMERALD <span>{company.toUpperCase()}</span></h3><p>{company === 'health' ? t.healthDescription : t.systemsDescription}</p></div><div className="card-link">{company === 'health' ? t.enterHealth : t.enterSystems}<ArrowRight size={16}/></div><div className="card-orbit" aria-hidden="true"/></Link>)}</div>
    </section>
    <HomeExploration/>
    <section id="vision" className="vision-section" data-reveal><div><span className="eyebrow">{t.visionTag}</span><h2>{t.visionTitle}</h2></div><div><p>{t.visionDescription}</p><div className="pillars">{t.pillars.map((pillar,index) => <div key={pillar} data-parallax><span>0{index+1}</span>{pillar}<Plus size={14}/></div>)}</div></div></section>
    <Contact/>
  </main>;
}
