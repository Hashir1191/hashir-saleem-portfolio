import {useState} from "react";
import {ArrowDown,ArrowUpRight,ArrowRight,Code2,Github,Linkedin,Mail,Menu,X,Sparkles,Workflow,Layers3,MapPin} from "lucide-react";
import {motion} from "framer-motion";
import SectionLabel from "./components/SectionLabel";
import ProjectCard from "./components/ProjectCard";
import CaseStudyModal from "./components/CaseStudyModal";
import {projects} from "./data/projects";

const rise = {hidden:{opacity:0,y:28},visible:{opacity:1,y:0,transition:{duration:.65,ease:[.22,1,.36,1]}}};

function Header() {
  const [open,setOpen] = useState(false);
  return <header className="site-header">
    <a href="#" className="wordmark" aria-label="Hashir Saleem home"><span>H.</span><small>HASHIR SALEEM</small></a>
    <nav className={open ? "nav nav-open" : "nav"} aria-label="Main navigation">
      {[["Work","#work"],["Approach","#approach"],["About","#about"],["Contact","#contact"]].map(([t,h]) => <a key={t} href={h} onClick={() => setOpen(false)}>{t}</a>)}
      <a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
    </nav>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
  </header>;
}

function Hero() {
  return <section className="hero section-wrap">
    <div className="hero-meta"><span>SOFTWARE DEVELOPER <i className="meta-dot" /></span><span><MapPin size={12}/> PRAYAGRAJ, INDIA · OPEN TO OPPORTUNITIES</span></div>
    <div className="hero-layout">
      <motion.div className="hero-copy" initial="hidden" animate="visible" variants={rise}>
        <div className="hero-eyebrow"><Sparkles size={13}/> SOFTWARE, WITH A HUMAN PERSPECTIVE</div>
        <h1>I build software<br/>that <em>moves work</em><br/>forward<span className="period">.</span></h1>
        <p className="hero-intro">I turn real business problems into thoughtful digital experiences — from Python-powered systems and ERP workflows to products built from the ground up.</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#work">Explore selected work <ArrowDown size={16}/></a>
          <a className="text-link" href="#about">Get to know me <ArrowUpRight size={16}/></a>
        </div>
      </motion.div>
      <motion.div className="hero-visual" initial={{opacity:0,scale:.94,x:20}} animate={{opacity:1,scale:1,x:0}} transition={{duration:.9,delay:.18,ease:"easeOut"}}>
        <div className="hero-visual-glow"/>
        <div className="orbit orbit-a"/><div className="orbit orbit-b"/>
        <div className="hero-monogram">H<span>.</span></div>
        <div className="floating-card code-card">
          <div className="code-card-head"><span/><span/><span/><b>build.py</b></div>
          <div className="code-lines"><i><b>01</b> <em>class</em> Builder:</i><i><b>02</b> &nbsp; understand(problem)</i><i><b>03</b> &nbsp; design(solution)</i><i><b>04</b> &nbsp; ship(value=True)</i><i><b>05</b> &nbsp; <strong>return</strong> progress</i></div>
        </div>
        <div className="floating-card visual-note"><span className="note-icon"><Workflow size={15}/></span><div><b>From workflow</b><small>to working software</small></div><ArrowUpRight size={15}/></div>
        <div className="hero-coordinate">25° 26' N<br/>81° 50' E</div>
        <div className="hero-orbit-label">ENGINEERING<br/>WITH INTENT</div>
      </motion.div>
    </div>
    <div className="hero-proof">
      <div><span>01 / THINK</span><b>Understand the problem</b></div>
      <div><span>02 / BUILD</span><b>Make it work beautifully</b></div>
      <div><span>03 / DELIVER</span><b>Care about the outcome</b></div>
    </div>
    <div className="hero-foot"><span>PYTHON · ERP · FULL-STACK</span><span>SCROLL TO EXPLORE ↓</span></div>
  </section>;
}

function Marquee() {
  const skills = ["Python","Product engineering","ERP systems","React","Automation","Business workflows","FastAPI","Problem solving"];
  return <div className="marquee-band" aria-label="Areas of focus"><div className="marquee-track">{[...skills,...skills].map((s,i)=><span key={i}>{s}<i>✳</i></span>)}</div></div>;
}

function Work({onOpen}) {
  return <section id="work" className="work-section section-wrap">
    <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{once:true,amount:.2}} variants={rise}>
      <div><SectionLabel>01 / SELECTED WORK</SectionLabel><h2>Ideas into<br/><em>useful things.</em></h2></div>
      <p className="section-aside">A closer look at the products, systems and reporting work where engineering meets real-world context.</p>
    </motion.div>
    <div className="project-grid">{projects.map((p,i)=><motion.div key={p.number} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{duration:.6,delay:i*.09}}><ProjectCard project={p} onOpen={onOpen}/></motion.div>)}</div>
    <div className="work-note"><span>NOTE / 001</span><p>Some professional work is presented as experience summaries rather than public code. Client data and confidential implementation details stay private.</p></div>
  </section>;
}

function Approach() {
  const items = [
    ["01","Understand the problem","Good software starts with understanding the people, process and constraints behind a request.",Layers3],
    ["02","Build for the next change","Readable code, clear boundaries and sensible architecture make systems easier to improve.",Code2],
    ["03","Verify the whole journey","A feature is not finished when it compiles. It is finished when the user can complete the task reliably.",Workflow],
    ["04","Own the handover","Communicate decisions, document what matters and leave the system easier for the next person.",ArrowUpRight]
  ];
  return <section id="approach" className="approach-section"><div className="section-wrap approach-inner">
    <div className="section-heading"><div><SectionLabel dark>02 / MY APPROACH</SectionLabel><h2>Good thinking.<br/><em>Better outcomes.</em></h2></div><p className="section-aside">I care about the result beyond the code: how it works, who it helps and whether someone else can confidently take it forward.</p></div>
    <div className="principle-list">{items.map(([n,t,d,Icon])=><div className="principle" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p><Icon size={19}/></div>)}</div>
    <blockquote>“The best solution is one that makes the next step <em>easier.</em>”</blockquote>
  </div></section>;
}

function About() {
  const skills = ["Python","FastAPI","React","JavaScript","Odoo","SQL","REST APIs","Git","Tailwind CSS","PostgreSQL"];
  return <section id="about" className="about-section section-wrap">
    <div className="section-heading"><div><SectionLabel>03 / THE PERSON</SectionLabel><h2>Curious by nature.<br/><em>Builder by habit.</em></h2></div><p className="section-aside">I’m a software developer who enjoys learning by building — from enterprise workflows to products of my own.</p></div>
    <div className="about-grid">
      <div className="about-statement">
        <div className="portrait-placeholder"><div className="portrait-grid"/><span>HS<span>.</span></span><small>HASHIR SALEEM <i>·</i> SOFTWARE DEVELOPER</small><b className="portrait-side">ALWAYS LEARNING / ALWAYS BUILDING</b></div>
        <p>Outside day-to-day engineering, I’m interested in product thinking, thoughtful interfaces and the small details that make technology feel useful.</p>
        <div className="about-callout"><Sparkles size={16}/><span>Curiosity is the start of every good build.</span></div>
      </div>
      <div className="timeline">
        <div className="timeline-item"><span>2021 — 2025</span><div><h3>B.Tech · Electronics & Communication</h3><p>Building a foundation in engineering and problem solving.</p></div></div>
        <div className="timeline-item"><span>PROFESSIONAL</span><div><h3>Software development · EOXS</h3><p>Enterprise Odoo customization, Python development, reporting, integrations, QA and client-facing delivery.</p></div></div>
        <div className="timeline-item"><span>INDEPENDENT</span><div><h3>TimeDrop · Product builder</h3><p>Exploring a delivery coordination product with a React frontend and Python backend.</p></div></div>
        <div className="focus-card"><span>WHAT I ENJOY WORKING ON</span><div><b>Complex workflows</b><b>Useful interfaces</b><b>Reliable systems</b></div></div>
      </div>
    </div>
    <div className="capabilities"><span>MY TOOLKIT</span><div>{skills.map(x=><b key={x}>{x}</b>)}</div></div>
  </section>;
}

function Contact() {
  return <section id="contact" className="contact-section"><div className="section-wrap contact-inner">
    <div className="contact-orb" aria-hidden="true"/>
    <SectionLabel dark>04 / START A CONVERSATION</SectionLabel><div className="contact-kicker">HAVE SOMETHING IN MIND?</div>
    <h2>Let’s make<br/><em>something matter.</em></h2>
    <p>I’m open to conversations about software engineering roles, interesting products and opportunities to build useful things with good people.</p>
    <a className="button button-light" href="mailto:YOUR_EMAIL@example.com">Start a conversation <ArrowUpRight size={17}/></a>
    <div className="contact-links">
      <a href="https://github.com/Hashir1191" target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight size={13}/></a>
      <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight size={13}/></a>
      <a href="mailto:YOUR_EMAIL@example.com"><Mail/> Email <ArrowUpRight size={13}/></a>
    </div>
  </div></section>;
}

export default function App() {
  const [active,setActive] = useState(null);
  return <>
    <Header/>
    <main><Hero/><Marquee/><Work onOpen={setActive}/><Approach/><About/><Contact/></main>
    <CaseStudyModal project={active} onClose={()=>setActive(null)}/>
    <footer className="site-footer"><a href="#" className="wordmark"><span>H.</span><small>HASHIR SALEEM</small></a><p>Thoughtful engineering. Human perspective.</p><span>© {new Date().getFullYear()} HASHIR SALEEM</span></footer>
  </>;
}
