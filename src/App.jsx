import {useState} from "react";
import {ArrowDown,ArrowUpRight,Github,Linkedin,Mail,Menu,X} from "lucide-react";
import {motion} from "framer-motion";
import SectionLabel from "./components/SectionLabel";
import ProjectCard from "./components/ProjectCard";
import CaseStudyModal from "./components/CaseStudyModal";
import {projects} from "./data/projects";

function Header() {
  const [open,setOpen] = useState(false);
  return <header className="site-header">
    <a href="#" className="wordmark"><span>H.</span><small>HASHIR SALEEM</small></a>
    <nav className={open ? "nav nav-open" : "nav"}>
      {[["Work","#work"],["Approach","#approach"],["About","#about"],["Contact","#contact"]].map(([t,h]) => <a key={t} href={h} onClick={() => setOpen(false)}>{t}</a>)}
      <a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
    </nav>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
  </header>;
}

function Hero() {
  return <section className="hero section-wrap">
    <div className="hero-meta"><span>SOFTWARE DEVELOPER</span><span>PRAYAGRAJ, INDIA · OPEN TO OPPORTUNITIES</span></div>
    <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.75}}>
      <h1>I build software<br />that <em>moves work</em><br />forward<span className="period">.</span></h1>
      <div className="hero-bottom">
        <p className="hero-intro">I work at the intersection of software engineering and real business problems — building applications, improving systems and making complex workflows simpler.</p>
        <div className="hero-actions"><a className="button button-dark" href="#work">Explore my work <ArrowDown size={16} /></a><a className="text-link" href="#about">A little about me <ArrowUpRight size={16} /></a></div>
      </div>
    </motion.div>
    <div className="hero-art" aria-hidden="true">
      <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-core">H<span>.</span></div>
      <div className="art-caption">THOUGHTFUL BY DESIGN<br />BUILT TO BE USEFUL</div><div className="art-coordinate">25° 26' N<br />81° 50' E</div><div className="art-stamp">ENGINEERING<br />WITH INTENT</div>
    </div>
    <div className="hero-foot"><span>PYTHON · ERP · FULL-STACK</span><span>SCROLL TO EXPLORE ↓</span></div>
  </section>;
}

function Work({onOpen}) {
  return <section id="work" className="work-section section-wrap">
    <div className="section-heading"><div><SectionLabel>01 / SELECTED WORK</SectionLabel><h2>Work with<br /><em>real-world context.</em></h2></div><p className="section-aside">A few areas where I’ve spent time solving problems, connecting systems and turning requirements into working software.</p></div>
    <div className="project-grid">{projects.map(p => <ProjectCard key={p.number} project={p} onOpen={onOpen} />)}</div>
    <div className="work-note"><span>NOTE / 001</span><p>Some professional work is presented as experience summaries rather than public code. Client data and confidential implementation details stay private.</p></div>
  </section>;
}

function Approach() {
  const items = [
    ["01","Understand the problem","Good software starts with understanding the people, process and constraints behind a request."],
    ["02","Build for the next change","Readable code, clear boundaries and sensible architecture make systems easier to improve."],
    ["03","Verify the whole journey","A feature is not finished when it compiles. It is finished when the user can complete the task reliably."],
    ["04","Own the handover","Communicate decisions, document what matters and leave the system easier for the next person."]
  ];
  return <section id="approach" className="approach-section"><div className="section-wrap approach-inner">
    <div className="section-heading"><div><SectionLabel dark>02 / MY APPROACH</SectionLabel><h2>Engineering is<br /><em>a team sport.</em></h2></div><p className="section-aside">I care about the result beyond the code: how it works, who it helps and whether someone else can confidently take it forward.</p></div>
    <div className="principle-list">{items.map(([n,t,d]) => <div className="principle" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><ArrowUpRight size={18} /></div>)}</div>
    <blockquote>“The best solution is one that makes the next step <em>easier.</em>”</blockquote>
  </div></section>;
}

function About() {
  return <section id="about" className="about-section section-wrap">
    <div className="section-heading"><div><SectionLabel>03 / THE PERSON</SectionLabel><h2>Curious by nature.<br /><em>Builder by habit.</em></h2></div><p className="section-aside">I’m a software developer who enjoys learning by building — from enterprise workflows to products of my own.</p></div>
    <div className="about-grid">
      <div className="about-statement"><div className="portrait-placeholder"><span>HS</span><small>HASHIR SALEEM · SOFTWARE DEVELOPER</small></div><p>Outside day-to-day engineering, I’m interested in product thinking, thoughtful interfaces and the small details that make technology feel useful.</p></div>
      <div className="timeline">
        <div className="timeline-item"><span>2021 — 2025</span><div><h3>B.Tech · Electronics & Communication</h3><p>Building a foundation in engineering and problem solving.</p></div></div>
        <div className="timeline-item"><span>PROFESSIONAL</span><div><h3>Software development · EOXS</h3><p>Enterprise Odoo customization, Python development, reporting, integrations, QA and client-facing delivery.</p></div></div>
        <div className="timeline-item"><span>INDEPENDENT</span><div><h3>TimeDrop · Product builder</h3><p>Exploring a delivery coordination product with a React frontend and Python backend.</p></div></div>
      </div>
    </div>
    <div className="capabilities"><span>WORKING TOOLKIT</span><div>{["Python","FastAPI","React","JavaScript","Odoo","SQL","REST APIs","Git","Tailwind CSS"].map(x => <b key={x}>{x}</b>)}</div></div>
  </section>;
}

function Contact() {
  return <section id="contact" className="contact-section"><div className="section-wrap contact-inner">
    <SectionLabel dark>04 / START A CONVERSATION</SectionLabel><h2>Have a problem<br />worth <em>solving?</em></h2>
    <p>I’m open to conversations about software engineering roles, interesting products and opportunities to build useful things with good people.</p>
    <a className="button button-light" href="mailto:YOUR_EMAIL@example.com">Write me an email <ArrowUpRight size={17} /></a>
    <div className="contact-links">
      <a href="https://github.com/Hashir1191" target="_blank" rel="noreferrer"><Github /> GitHub <ArrowUpRight size={13} /></a>
      <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn <ArrowUpRight size={13} /></a>
      <a href="mailto:YOUR_EMAIL@example.com"><Mail /> Email <ArrowUpRight size={13} /></a>
    </div>
  </div></section>;
}

export default function App() {
  const [active,setActive] = useState(null);
  return <>
    <Header />
    <main><Hero /><Work onOpen={setActive} /><Approach /><About /><Contact /></main>
    <CaseStudyModal project={active} onClose={() => setActive(null)} />
    <footer className="site-footer"><a href="#" className="wordmark"><span>H.</span><small>HASHIR SALEEM</small></a><p>Thoughtful engineering. Human perspective.</p><span>© {new Date().getFullYear()} HASHIR SALEEM</span></footer>
  </>;
}