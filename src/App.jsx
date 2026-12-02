import { useState } from "react";
import { ArrowDown, ArrowUpRight, ArrowRight, Code2, Github, Linkedin, Mail, Menu, X, Sparkles, Workflow, Layers3, MapPin, Download, CalendarDays, Box, Users, Terminal, Zap, Atom, Phone, MessageCircle, Send } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import SectionLabel from "./components/SectionLabel";
import ProjectCard from "./components/ProjectCard";
import CaseStudyModal from "./components/CaseStudyModal";
import { projects } from "./data/projects";

const rise = { hidden: { opacity: 0, y: 26 }, visible: { opacity: 1, y: 0, transition: { duration: .65, ease: [.22, 1, .36, 1] } } };
const navItems = [["Home", "#home"], ["About", "#about"], ["Work", "#work"], ["Approach", "#approach"], ["Contact", "#contact"]];

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

function Brand() {
  return <a href="#home" className="brand" aria-label="Hashir Saleem home"><span className="brand-mark">HS</span><span className="brand-name">Hashir Saleem</span></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  return <><ScrollProgress/><header className="site-header">
    <Brand />
    <nav className={open ? "nav nav-open" : "nav"} aria-label="Main navigation">
      {navItems.map(([label, href]) => <a key={label} className={label === "Home" ? "active" : ""} href={href} onClick={() => setOpen(false)}>{label}</a>)}
    </nav>
    <a className="resume-link" href="/Hashir_Saleem_software.pdf" download="Hashir_Saleem_software.pdf" aria-label="Download Resume"><Download size={16}/><span>Resume</span></a>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
  </header></>;
}

function Hero() {
  const skills = [["python", "Python", "Python"], ["fastapi", "FastAPI", "Zap"], ["odoo", "Odoo (ERP)", "Circle"], ["react", "React", "Atom"]];
  return <section id="home" className="hero section-wrap">
    <div className="hero-copy">
      <div className="availability"><i/> Available for Opportunities</div>
      <motion.div initial="hidden" animate="visible" variants={rise}>
        <h1>Hi, I’m<br/><em>Hashir Saleem</em></h1>
        <h2>Software Developer <span>|</span> Python &amp; ERP Specialist</h2>
        <p>I build practical, scalable software solutions with Python, Odoo and modern web technologies. I enjoy turning business requirements into clean, efficient systems that solve real problems.</p>
        <div className="hero-actions">
          <a className="button button-gold" href="#work">Explore My Work <ArrowRight size={18}/></a>
          <a className="button button-outline" href="https://github.com/Hashir1191" target="_blank" rel="noreferrer"><Github size={18}/> View GitHub</a>
        </div>
      </motion.div>
      <motion.div className="hero-stats" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .3 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: .1 } } }}>
        <motion.div variants={rise}><CalendarDays/><b>2+ Years</b><small>Industry Experience</small></motion.div>
        <motion.div variants={rise}><Code2/><b>15+</b><small>Modules &amp; Features</small></motion.div>
        <motion.div variants={rise}><Box/><b>6+</b><small>Major Projects</small></motion.div>
        <motion.div variants={rise}><Users/><b>10+</b><small>Client Integrations</small></motion.div>
      </motion.div>
    </div>
    <motion.div className="hero-portrait" initial={{ opacity: 0, y: 24, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .8, delay: .12 }}>
      <div className="portrait-halo"/>
      <div className="portrait-image-wrap" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <img className="profile-photo" src="/images/hashir-profile.svg" alt="Hashir Saleem, Software Developer" fetchPriority="high" style={{ width: "auto", height: "auto", maxWidth: 300, maxHeight: 400, objectFit: "contain", objectPosition: "center", transform: "none", margin: "auto" }}/>
      </div>
      <div className="portrait-note">Software<br/>Developer <ArrowUpRight size={17}/></div>
      <div className="skills-float"><div className="skills-title"><Terminal size={17}/> TECH STACK</div>
        {skills.map(([key, label, icon]) => <div className="skill-row" key={key}><span className={`skill-icon ${key}`}>{icon === "Zap" ? <Zap/> : icon === "Atom" ? <Atom/> : icon === "Circle" ? <span/> : <Code2/>}</span>{label}</div>)}
      </div>
    </motion.div>
    <div className="hero-bottom-line"><span>PYTHON · ERP · FULL-STACK DEVELOPMENT</span><span>BASED IN PRAYAGRAJ, INDIA</span></div>
  </section>;
}

function Marquee() {
  const skills = ["Python", "Product Engineering", "ERP Systems", "React", "Automation", "Business Workflows", "FastAPI", "Problem Solving"];
  return <div className="marquee-band"><div className="marquee-track">{[...skills, ...skills].map((s, i) => <span key={i}>{s}<i>✳</i></span>)}</div></div>;
}

function Work({ onOpen }) {
  return <section id="work" className="work-section section-wrap">
    <motion.div className="section-heading" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={rise}>
      <div><SectionLabel>01 / SELECTED WORK</SectionLabel><h2>Ideas into<br/><em>useful things.</em></h2></div>
      <p className="section-aside">A closer look at the products, systems and reporting work where engineering meets real-world context.</p>
    </motion.div>
    <div className="project-grid">{projects.map((p, i) => <motion.div key={p.number} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .55, delay: i * .08 }}><ProjectCard project={p} onOpen={onOpen}/></motion.div>)}</div>
    <div className="work-note"><span>NOTE / 001</span><p>Some professional work is presented as experience summaries rather than public code. Client data and confidential implementation details stay private.</p></div>
  </section>;
}

function Experience() {
  const roles = [
    ["2021 — 2025", "B.Tech · Electronics & Communication", "Built a foundation in engineering, analytical thinking and structured problem solving."],
    ["PROFESSIONAL EXPERIENCE", "Software Developer · EOXS", "Worked across Odoo ERP customization, Python development, reporting, integrations, QA and client-facing delivery."],
    ["INDEPENDENT PRODUCT", "TimeDrop · Product builder", "Building a delivery coordination concept with a React frontend and Python/FastAPI backend."]
  ];
  return <section id="experience" className="experience-section">
    <div className="section-wrap">
      <div className="section-heading"><div><SectionLabel dark>02 / EXPERIENCE</SectionLabel><h2>Built through<br/><em>real-world work.</em></h2></div><p className="section-aside">A blend of software engineering, business process understanding and ownership from development through delivery.</p></div>
      <div className="experience-list">{roles.map(([date, title, desc], i) => <motion.div className="experience-item" key={title} initial={{ opacity: 0, x: -22 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .55, delay: i * .12 }}><span>{date}</span><div><h3>{title}</h3><p>{desc}</p></div><b>0{i + 1}</b></motion.div>)}</div>
    </div>
  </section>;
}

function Approach() {
  const items = [
    ["01", "Understand the problem", "Good software starts with understanding the people, process and constraints behind a request.", Layers3],
    ["02", "Build for the next change", "Readable code, clear boundaries and sensible architecture make systems easier to improve.", Code2],
    ["03", "Verify the whole journey", "A feature is not finished when it compiles. It is finished when the user can complete the task reliably.", Workflow],
    ["04", "Own the handover", "Communicate decisions, document what matters and leave the system easier for the next person.", ArrowUpRight]
  ];
  return <section id="approach" className="approach-section"><div className="section-wrap approach-inner">
    <div className="section-heading"><div><SectionLabel dark>03 / MY APPROACH</SectionLabel><h2>Good thinking.<br/><em>Better outcomes.</em></h2></div><p className="section-aside">I care about the result beyond the code: how it works, who it helps and whether someone else can confidently take it forward.</p></div>
    <div className="principle-list">{items.map(([n, t, d, Icon], i) => <motion.div className="principle" key={n} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .3 }} transition={{ duration: .5, delay: i * .09 }}><span>{n}</span><h3>{t}</h3><p>{d}</p><Icon size={19}/></motion.div>)}</div>
    <blockquote>“The best solution is one that makes the next step <em>easier.</em>”</blockquote>
  </div></section>;
}

function About() {
  const skills = ["Python", "FastAPI", "React", "JavaScript", "Odoo", "SQL", "REST APIs", "Git", "Tailwind CSS", "PostgreSQL"];
  return <section id="about" className="about-section section-wrap">
    <div className="section-heading"><div><SectionLabel>04 / THE PERSON</SectionLabel><h2>Curious by nature.<br/><em>Builder by habit.</em></h2></div><p className="section-aside">I’m a software developer who enjoys learning by building — from enterprise workflows to products of my own.</p></div>
    <div className="about-grid">
      <div className="about-statement"><div className="about-photo-card" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}><img src="/images/hashir-profile.svg" alt="Hashir Saleem in a professional office portrait" loading="lazy" style={{ width: "auto", height: "auto", maxWidth: 300, maxHeight: 400, objectFit: "contain", objectPosition: "center", margin: "auto" }}/><div className="about-photo-caption"><span>THE PERSON BEHIND THE CODE</span><strong>Hashir Saleem</strong><small>Software Developer · Python &amp; ERP</small></div></div>
        <p>Outside day-to-day engineering, I’m interested in product thinking, thoughtful interfaces and the small details that make technology feel useful.</p>
        <div className="about-callout"><Sparkles size={16}/><span>Curiosity is the start of every good build.</span></div>
      </div>
      <div className="timeline"><div className="timeline-item"><span>HOW I WORK</span><div><h3>Engineering with context</h3><p>I like understanding the business process behind a feature, not just the ticket requirements.</p></div></div><div className="timeline-item"><span>WHAT I VALUE</span><div><h3>Clarity and ownership</h3><p>Maintainable code, honest communication, careful QA and dependable delivery.</p></div></div><div className="timeline-item"><span>WHAT’S NEXT</span><div><h3>Growing as a product-minded engineer</h3><p>Deepening Python and full-stack skills while building software that solves practical problems.</p></div></div>
        <div className="focus-card"><span>WHAT I ENJOY WORKING ON</span><div><b>Complex workflows</b><b>Useful interfaces</b><b>Reliable systems</b></div></div></div>
    </div>
    <div className="capabilities"><span>MY TOOLKIT</span><div>{skills.map(x => <b key={x}>{x}</b>)}</div></div>
  </section>;
}

function Contact() {
  const contactItems = [
    { label: "EMAIL", value: "Hashirsaleem326@gmail.com", detail: "Best for professional enquiries", href: "mailto:Hashirsaleem326@gmail.com", Icon: Mail, action: "Send an email" },
    { label: "GITHUB", value: "github.com/Hashir1191", detail: "Explore my code and projects", href: "https://github.com/Hashir1191", Icon: Github, action: "View profile", external: true },
    { label: "LOCATION", value: "Prayagraj, India", detail: "Open to remote and relocation opportunities", href: "https://www.google.com/maps/search/?api=1&query=Prayagraj%2C%20India", Icon: MapPin, action: "View location", external: true },
    { label: "LINKEDIN", value: "linkedin.com/in/hashir-saleem-1914a3222", detail: "Professional network and experience", href: "https://www.linkedin.com/in/hashir-saleem-1914a3222/", Icon: Linkedin, action: "View LinkedIn", external: true },
    { label: "PHONE", value: "+91 79059 53126", detail: "Call me directly for a conversation", href: "tel:+917905953126", Icon: Phone, action: "Call now" },
    { label: "WHATSAPP", value: "Chat on WhatsApp", detail: "Send me a direct message", href: "https://wa.me/917905953126", Icon: MessageCircle, action: "Open WhatsApp", external: true }
  ];
  return <section id="contact" className="contact-section"><div className="section-wrap contact-inner">
    <div className="contact-orb" aria-hidden="true"/>
    <SectionLabel dark>05 / LET’S CONNECT</SectionLabel><div className="contact-kicker">HAVE SOMETHING IN MIND?</div>
    <h2>Let’s make<br/><em>something matter.</em></h2>
    <p>I’m open to software engineering opportunities, collaborations and conversations about building useful products. Choose the easiest way to reach me.</p>
    <a className="button button-gold contact-primary" href="mailto:Hashirsaleem326@gmail.com?subject=Let's%20connect">Start a conversation <ArrowUpRight size={17}/></a>
    <motion.div className="contact-card-grid" initial="hidden" whileInView="visible" viewport={{ once: true, amount: .18 }} variants={{ hidden: {}, visible: { transition: { staggerChildren: .1 } } }}>
      {contactItems.map(({label,value,detail,href,Icon,action,external,pending}) => <motion.a
        className={pending ? "contact-card contact-card-pending" : "contact-card"}
        key={label} href={href || "#contact"} target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined} onClick={pending ? event => event.preventDefault() : undefined}
        variants={rise} whileHover={pending ? undefined : { y: -6, scale: 1.015 }}
        whileTap={pending ? undefined : { scale: .985 }} aria-label={pending ? action : label + ": " + value}>
        <span className="contact-card-icon"><Icon size={20}/></span><span className="contact-card-label">{label}</span>
        <strong>{value}</strong><small>{detail}</small><span className="contact-card-action">{action} {!pending && <ArrowUpRight size={14}/>}</span>
      </motion.a>)}
    </motion.div>
    <div className="contact-bottom-note"><span><i/> OPEN TO THE RIGHT OPPORTUNITY</span><span>Usually responds within 1–2 working days</span></div>
  </div></section>;
}

export default function App() {
  const [active, setActive] = useState(null);
  return <>
    <Header/>
    <main><Hero/><Marquee/><Work onOpen={setActive}/><Experience/><Approach/><About/><Contact/></main>
    <CaseStudyModal project={active} onClose={() => setActive(null)}/>
    <footer className="site-footer"><Brand/><p>Thoughtful engineering. Human perspective.</p><span>© {new Date().getFullYear()} HASHIR SALEEM</span></footer>
  </>;
}
