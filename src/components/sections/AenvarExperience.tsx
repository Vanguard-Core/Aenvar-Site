"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, BarChart3, Blocks, Check, Code2, Database, Globe2, Layers3, ShieldCheck, Workflow } from "lucide-react";
import { company } from "@/src/content/company";
import { cases } from "@/src/content/cases";
import { services } from "@/src/content/services";
import { whatsappLink } from "@/src/content/contact";
import AenvarMark from "@/src/components/common/AenvarMark";
import AenvarSplash from "./AenvarSplash";

const steps = [
  ["01", "Diagnóstico", "Entendemos o negócio, as pessoas e o problema que precisa ser resolvido."],
  ["02", "Estratégia", "Definimos escopo, prioridades, arquitetura e os objetivos de cada entrega."],
  ["03", "Desenvolvimento", "Construímos em ciclos curtos, com validações e comunicação direta."],
  ["04", "Lançamento", "Publicamos, documentamos e acompanhamos os primeiros passos do produto."],
];

const specialties = [
  { icon: Blocks, text: "Sistemas corporativos" },
  { icon: Globe2, text: "Plataformas web" },
  { icon: Database, text: "APIs e integrações" },
  { icon: BarChart3, text: "Dashboards" },
  { icon: Workflow, text: "Automação" },
  { icon: ShieldCheck, text: "Arquitetura segura" },
];

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 34 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-10%" }} transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function ProcessRail() {
  const ref = useRef<HTMLElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (progress) => -travel * progress);
  const progress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const measure = () => {
      if (windowRef.current && trackRef.current) {
        setTravel(Math.max(0, trackRef.current.scrollWidth - windowRef.current.clientWidth));
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (windowRef.current) observer.observe(windowRef.current);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, []);
  return <section ref={ref} id="processo" className="process-rail relative hidden h-[250vh] md:block">
    <div className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden py-20">
      <div className="mx-auto w-full max-w-[1440px] px-6 lg:px-12">
        <Reveal><p className="eyebrow">PROCESSO · DO INÍCIO À ENTREGA</p><h2 className="display-heading mt-5 max-w-4xl">Clareza em cada<br/><span className="text-blue-400">etapa do caminho.</span></h2><p className="mt-5 max-w-xl text-base leading-7 text-slate-400">Um processo colaborativo, com decisões visíveis e entregas que avançam junto com o seu negócio.</p></Reveal>
      </div>
      <div ref={windowRef} className="process-window mt-16">
      <motion.div ref={trackRef} style={{ x }} className="process-track flex w-max gap-6">
        {steps.map(([number, title, description], i) => <article key={number} className="process-step shrink-0 border-t border-white/15 pt-6">
          <div className="flex items-center gap-4"><span className="text-xs font-bold tracking-[.3em] text-cyan-300">{number}</span><div className="h-px flex-1 bg-white/10"/></div>
          <h3 className="mt-7">{title}</h3><p className="process-description mt-4 text-slate-400">{description}</p>
          <div className="mt-10 flex items-center gap-3 text-xs uppercase tracking-[.2em] text-slate-500"><span className="flex size-8 items-center justify-center rounded-full border border-white/15">{i < 3 ? <ArrowRight size={14}/> : <Check size={14}/>}</span>{i === 3 ? "Produto no ar" : "Próxima etapa"}</div>
        </article>)}
      </motion.div>
      </div>
      <div className="absolute inset-x-6 bottom-8 mx-auto h-px max-w-[1440px] bg-white/10 lg:inset-x-12"><motion.div style={{ width: progress }} className="h-full origin-left bg-gradient-to-r from-blue-600 to-cyan-300"/></div>
    </div>
  </section>;
}

export default function AenvarExperience() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useTransform(heroProgress, [0, 1], [1, 0.88]);
  const heroY = useTransform(heroProgress, [0, 1], [0, 100]);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return <main className="aenvar-site">
    <AenvarSplash />

    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="site-shell flex h-[76px] items-center justify-between gap-5">
        <a href="#inicio" aria-label="Aenvar, início" className="flex items-center gap-3"><AenvarMark className="size-8"/><span className="display-wordmark">AENVAR<span className="text-cyan-300">.</span></span></a>
        <nav className="hidden items-center gap-8 lg:flex">{[["Início","inicio"],["Soluções","servicos"],["Projetos","projetos"],["Processo","processo"],["Contato","contato"]].map(([label,id])=><a key={id} href={`#${id}`} className="nav-link">{label}</a>)}</nav>
        <div className="flex items-center gap-3"><a className="header-cta hidden sm:inline-flex" href={whatsappLink()}>Solicitar orçamento <ArrowUpRight size={14}/></a>
          <button type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} aria-expanded={menuOpen} className={`menu-toggle ${menuOpen ? "is-open" : ""}`} onClick={() => setMenuOpen((value) => !value)}><span/><span/></button>
        </div>
      </div>
      <div className="header-rule"/>
    </header>

    <div className={`mobile-nav ${menuOpen ? "mobile-nav--open" : ""}`} aria-hidden={!menuOpen}>
      <AenvarMark className="absolute right-[-9rem] top-20 size-[28rem] opacity-[.045]"/>
      <nav>{[["01","Início","inicio"],["02","Soluções","servicos"],["03","Projetos","projetos"],["04","Processo","processo"],["05","Contato","contato"]].map(([n,label,id])=><a key={id} href={`#${id}`} onClick={()=>setMenuOpen(false)}><span>{n}</span>{label}<ArrowUpRight size={18}/></a>)}</nav>
      <a href={whatsappLink()} className="mobile-nav-cta" onClick={()=>setMenuOpen(false)}>Solicitar orçamento <ArrowRight size={16}/></a>
    </div>

    <section ref={heroRef} id="inicio" className="hero-stage">
      <motion.div style={{ scale: heroScale, y: heroY }} className="hero-inner site-shell">
        <div className="hero-orb" aria-hidden="true"/><div className="hero-grid" aria-hidden="true"/>
        <div className="hero-topline"><span><i/> SOFTWARE · PRODUTO DIGITAL · AUTOMAÇÃO</span></div>
        <h1 className="hero-title"><span>AEN</span><span className="hero-title-accent">VAR</span><span className="hero-period">.</span></h1>
        <div className="hero-bottomline"><div><p className="eyebrow text-cyan-300">TECNOLOGIA QUE MOVE NEGÓCIOS</p><h2>Ideias complexas.<br/><span>Soluções que funcionam.</span></h2></div><a href="#sobre" className="scroll-cue"><span>Role para explorar</span><ArrowDown size={15}/></a></div>
      </motion.div>
    </section>

    <div className="ticker" aria-hidden="true"><div className="ticker-track">{Array.from({length:2},(_,i)=><span key={i}>Sistemas sob medida <b>✳</b> APIs & integrações <b>✳</b> Dados e inteligência <b>✳</b> Automação de processos <b>✳</b> Engenharia de produto <b>✳</b></span>)}</div></div>

    <section id="sobre" className="story-section site-shell section-pad">
      <Reveal><p className="eyebrow">[ 01 — ABORDAGEM ]</p><h2 className="display-heading story-title">Não entregamos<br/>só código<span className="text-blue-400">.</span></h2></Reveal>
      <div className="story-lower"><div className="story-words">{["Entender","Desenhar","Construir","Evoluir"].map((word,i)=><Reveal key={word} delay={i*.08}><span className="story-word"><small>0{i+1}</small>{word}</span></Reveal>)}</div><Reveal delay={.15}><p className="max-w-lg text-lg leading-8 text-slate-400">A {company.name} transforma desafios reais em software confiável: da primeira conversa à operação, com engenharia cuidadosa e parceria direta.</p><a href="#servicos" className="text-link mt-7">Conheça nossas soluções <ArrowRight size={15}/></a></Reveal></div>
    </section>

    <section id="servicos" className="services-section section-pad">
      <div className="site-shell"><Reveal><p className="eyebrow">02 — O QUE FAZEMOS</p><div className="section-heading-row"><h2 className="display-heading">Software com<br/><span className="text-blue-400">propósito.</span></h2><p className="max-w-md leading-7 text-slate-400">Da arquitetura à interface, conectamos tecnologia e contexto para entregar soluções que acompanham o crescimento do seu negócio.</p></div></Reveal>
        <div className="service-list">{services.slice(0,4).map((service,i)=>{const Icon=service.icon;return <motion.article key={service.title} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:"-8%"}} transition={{duration:.65,delay:i*.08}} className="service-row group"><span className="service-number">0{i+1}</span><div className="service-icon"><Icon size={20}/></div><div className="service-copy"><h3>{service.title}</h3><p>{service.description}</p></div><ArrowUpRight className="service-arrow" size={22}/><div className="service-glow"/></motion.article>})}</div>
        <div className="specialty-strip">{specialties.map(({icon:Icon,text})=><span key={text}><Icon size={14}/>{text}</span>)}</div>
      </div>
    </section>

    <ProcessRail/>
    <section className="mobile-process md:hidden section-pad"><div className="site-shell"><p className="eyebrow">PROCESSO · 04 ETAPAS</p><h2 className="display-heading mt-4">Clareza em cada<br/><span className="text-blue-400">etapa do caminho.</span></h2><div className="mt-10 border-l border-cyan-300/30 pl-6">{steps.map(([n,title,description])=><article key={n} className="relative mb-9"><span className="absolute -left-[31px] top-1 flex size-3 items-center justify-center rounded-full bg-cyan-300 ring-4 ring-[#080c17]"/><p className="eyebrow text-cyan-300">{n}</p><h3 className="mt-2 text-2xl font-semibold">{title}</h3><p className="mt-2 max-w-sm text-sm leading-6 text-slate-400">{description}</p></article>)}</div></div></section>

    <section id="projetos" className="projects-section section-pad"><div className="site-shell"><Reveal><p className="eyebrow">03 — PROJETOS</p><div className="section-heading-row"><h2 className="display-heading">Feito para<br/><span className="text-blue-400">resolver.</span></h2><p className="max-w-md leading-7 text-slate-400">Alguns exemplos de sistemas, plataformas e experiências criados para necessidades reais.</p></div></Reveal>
      <div className="project-grid">{cases.map((item,i)=>{const Icon=item.icon ?? Code2;return <Reveal key={item.title} delay={i*.08}><article className="project-card"><a className="project-card-link" href={item.url ?? undefined} target={item.url ? "_blank" : undefined} rel={item.url ? "noreferrer" : undefined} aria-label={item.url ? `Abrir projeto ${item.title}` : undefined}><div className="project-art">{item.image && <img src={item.image} alt={`Prévia do projeto ${item.title}`} loading="lazy"/>}<div className="project-art-grid"/><div className="project-art-glow"/><span className="project-index">0{i+1} / 0{cases.length}</span><Icon className="project-icon" size={62} strokeWidth={1}/>{item.url && <span className="project-open"><ArrowUpRight size={19}/></span>}</div></a><div className="project-meta"><span>{item.category}</span><span>{item.status ?? "PROJETO AENVAR"}</span></div><h3>{item.url ? <a href={item.url} target="_blank" rel="noreferrer">{item.title}</a> : item.title}</h3><p>{item.description}</p><div className="project-tags">{item.techs.slice(0,3).map(tag=><span key={tag}>{tag}</span>)}</div>{item.url && <a href={item.url} target="_blank" rel="noreferrer" className="text-link mt-5">Abrir projeto <ArrowUpRight size={15}/></a>}</article></Reveal>})}</div>
      </div></section>

    <section className="principles-section section-pad"><div className="site-shell"><Reveal><p className="eyebrow">04 — NOSSO COMPROMISSO</p><h2 className="display-heading mt-5">Feito para durar.<br/><span className="text-blue-400">Pronto para crescer.</span></h2></Reveal><div className="principle-grid">{[["01","Arquitetura sólida","Base técnica organizada, segura e preparada para evoluir."],["02","Foco no negócio","Cada decisão conecta a solução aos objetivos da operação."],["03","Parceria direta","Comunicação próxima, entregas visíveis e responsabilidade do começo ao fim."]].map(([n,title,desc])=><Reveal key={n}><article className="principle-card"><span>{n}</span><Layers3 size={19} className="text-cyan-300"/><h3>{title}</h3><p>{desc}</p></article></Reveal>)}</div></div></section>

    <section id="contato" className="contact-section section-pad"><div className="site-shell"><Reveal><div className="contact-panel"><div className="contact-glow"/><p className="eyebrow">DISPONÍVEL PARA NOVOS PROJETOS</p><h2 className="display-heading">Vamos construir<br/><span className="text-cyan-300">o próximo passo?</span></h2><p className="mt-6 max-w-xl leading-7 text-slate-300">Conte o que precisa mudar no seu negócio. Vamos encontrar juntos a solução e o caminho para chegar lá.</p><div className="mt-9 flex flex-col gap-3 sm:flex-row"><a className="primary-action" href={whatsappLink()}>Falar sobre um projeto <ArrowRight size={17}/></a><a className="secondary-action" href={`mailto:${company.email}`}>{company.email}</a></div><div className="contact-foot"><span>MAIRIPORÃ — SP · ATENDIMENTO REMOTO</span><a href={`tel:+${company.whatsapp}`}>{company.whatsapp.replace(/^55(\d{2})(\d{5})(\d{4})$/,"+$1 ($2) $3")}</a></div></div></Reveal></div></section>
  </main>;
}
