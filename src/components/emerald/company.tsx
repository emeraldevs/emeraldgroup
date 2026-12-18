import { ClientOnly, Link, useNavigate, useSearch } from '@tanstack/react-router';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, Minimize2, Pause, Play, RotateCcw, MoveUpRight } from 'lucide-react';
import { useLanguage } from './language';
import { Contact, Welcome } from './layout';
import { experienceContent, layers, resolveLayer, type CompanyKind } from './experience-content';
import { CompanyShowcase } from './showcase';
const ImmersiveScene=lazy(() => import('./immersive-scene'));
export function Company({ company }: { company: CompanyKind }) {
  const { t, language }=useLanguage();
  const e=experienceContent[language], data=e[company];
  const search=useSearch({strict:false});
  const layer=resolveLayer(search.layer);
  const index=layers.indexOf(layer);
  const navigate=useNavigate();
  const [paused,setPaused]=useState(true),[ready,setReady]=useState(false),[reset,setReset]=useState(0),[fullscreen,setFullscreen]=useState(false);
  const stage=useRef<HTMLDivElement>(null);
  useEffect(() => {setPaused(window.matchMedia('(prefers-reduced-motion: reduce)').matches);},[]);
  useEffect(() => { const sync=() => setFullscreen(document.fullscreenElement===stage.current);document.addEventListener('fullscreenchange',sync);return () => document.removeEventListener('fullscreenchange',sync); },[]);
  function select(value:number){ const next=layers[(value+layers.length)%layers.length] ?? 'core';void navigate({to:company==='health' ? '/health' : '/systems',search:{layer:next},resetScroll:false}); }
  async function toggleFullscreen(){if(document.fullscreenElement)await document.exitFullscreen();else if(stage.current?.requestFullscreen)await stage.current.requestFullscreen();}
  const health=company==='health';
  return <main className={`company-page ${company} immersive-company`}>
    <section className="universe-intro" data-reveal><div className="universe-top"><Link to="/" className="back-link"><ArrowLeft size={14}/>{t.back}</Link><span className="eyebrow">{t.part}</span><span className="hero-index">{health ? '02' : '03'} / 03</span></div>
      <div className="universe-heading"><div><span className="eyebrow">{health ? t.healthLabel : t.systemsLabel}</span><h1>EMERALD <span>{company.toUpperCase()}</span></h1></div><p>{data.message}</p></div>
    </section>
    <div ref={stage} className={`universe-stage universe-${company}`} data-testid="universe-stage" data-reveal {...(ready ? {'data-scene-ready':'true'} : {})}>
      <div className="universe-canvas"><ClientOnly fallback={<div className="universe-loading">{e.loading}</div>}><Suspense fallback={<div className="universe-loading">{e.loading}</div>}><ImmersiveScene company={company} layer={layer} paused={paused} reset={reset} ready={() => setReady(true)}/></Suspense></ClientOnly></div>
      <div className="universe-overlay">
      <div className="universe-scanline" aria-hidden="true"/>
      <div className="universe-status"><i className="status-dot"/>{data.name}<span>0{index+1} / 03</span></div>
      <div className="universe-coordinate top-left" aria-hidden="true">SYS // {company === 'health' ? 'CARE-01' : 'ENGINE-01'}<span>LIVE MODEL</span></div>
      {!health && <div className="universe-coordinate bottom-right" aria-hidden="true">{layer.toUpperCase()}<span>{paused ? 'HOLD' : 'ACTIVE'}</span></div>}
      <div className="universe-crosshair" aria-hidden="true">+</div>
      <div className="universe-panel" role="region" aria-label={e.selected} aria-live="polite"><span className="micro-label">{e.selected} / 0{index+1}</span><h2>{data.titles[index]}</h2><p>{data.descriptions[index]}</p><div className="universe-tags">{data.tags[index]?.map(tag => <span key={tag}>{tag}</span>)}</div><div className="layer-arrows"><button aria-label={e.previous} onClick={() => select(index-1)}><ChevronLeft size={16}/></button><button aria-label={e.next} onClick={() => select(index+1)}><ChevronRight size={16}/></button></div></div>
      <div className="universe-tools"><button aria-label={paused ? t.resume : t.pause} onClick={() => setPaused(!paused)}>{paused ? <Play size={15}/> : <Pause size={15}/>}</button><button aria-label={e.reset} onClick={() => {setReady(false);setReset(reset+1);}}><RotateCcw size={15}/></button><button aria-label={fullscreen ? e.exit : e.full} onClick={() => void toggleFullscreen()}>{fullscreen ? <Minimize2 size={15}/> : <Maximize2 size={15}/>}</button></div>
      <div className="universe-hint"><MoveUpRight size={13}/>{e.drag}</div><div className="universe-disclaimer">{e.illustrative}</div>
      </div>
    </div>
    <section className="universe-navigation" aria-label={e.explore} data-reveal><div className="navigation-caption"><span className="eyebrow">{e.explore}</span><span className="micro-label">EMERALD {company.toUpperCase()}</span></div><div className="universe-layer-buttons">{layers.map((value,i) => <button key={value} data-parallax aria-pressed={layer===value} onClick={() => select(i)}><span>0{i+1}</span><strong>{data.titles[i]}</strong><ArrowUpRight size={17}/></button>)}</div></section>
    <CompanyShowcase company={company}/>
    <div className="universe-welcome"><Welcome/></div>
    <section className="universe-statement" data-reveal><span className="eyebrow">{health ? t.healthLabel : t.systemsLabel}</span><h2>{health ? t.healthHeadline.join('\n') : t.systemsHeadline.join('\n')}</h2><p>{health ? t.healthDescription : t.systemsDescription}</p>
      {health && <div className="health-metrics" aria-label={t.healthClientCount}>
        <div data-parallax><span>05+</span><small>{t.healthClientLabel}</small></div>
        <div data-parallax><span>300+</span><small>{t.healthUserLabel}</small></div>
      </div>}
      <Link className="text-button" to={health ? '/systems' : '/health'}>{t.next}<ArrowUpRight size={16}/></Link>
    </section>
    <Contact/>
  </main>;
}
