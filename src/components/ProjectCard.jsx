import {ArrowUpRight,ArrowRight} from "lucide-react";
import { motion } from "framer-motion";

function Preview({type}) {
  if (type === "map") return <div className="mock mock-map">
    <div className="mock-head">TIMEDROP / DELIVERY OVERVIEW</div>
    <div className="mock-body"><aside>t.<i /><i /><i /></aside><div className="mock-main">
      <small>GOOD MORNING</small><b>Today, your deliveries</b>
      <div className="mock-stats"><span>IN TRANSIT<strong>08</strong></span><span>DELIVERED<strong>24</strong></span><span>SCHEDULED<strong>12</strong></span></div>
      <div className="map-art"><i /><i /><i /><b /></div>
    </div></div>
  </div>;
  if (type === "erp") return <div className="mock mock-erp">
    <div className="mock-head">O / OPERATIONS <span>WORKSPACE</span></div>
    <div className="erp-mock-layout"><aside>OVERVIEW<i /><i /><i /><i /></aside><div>
      <small>BUSINESS OVERVIEW</small><h4>Operations at a glance</h4>
      <div className="mock-kpis"><i /><i /><i /></div><div className="mock-bars">{Array.from({length:9},(_,i) => <i key={i} />)}</div>
      <div className="mock-lines"><i /><i /><i /></div>
    </div></div>
  </div>;
  return <div className="mock mock-chart"><small>PERFORMANCE / INVENTORY</small><h4>Inventory intelligence</h4>
    <div className="mock-kpis"><i /><i /></div>
    <div className="chart-art"><svg viewBox="0 0 440 130" preserveAspectRatio="none">
      <path d="M0 105 C35 100 48 68 85 78 S135 95 170 55 S225 64 255 42 S310 62 350 22 S400 34 440 8" fill="none" stroke="#a9c7d0" strokeWidth="3" />
      <path d="M0 120 C35 115 48 93 85 101 S135 112 170 83 S225 91 255 72 S310 80 350 59 S400 67 440 48" fill="none" stroke="#d4bfa1" strokeWidth="2" />
    </svg></div>
  </div>;
}

export default function ProjectCard({project,onOpen}) {
  return <motion.article className="project-card" whileHover={{ y: -7 }} transition={{ type: "spring", stiffness: 260, damping: 22 }}>
    <button className={`project-visual visual-${project.tone}`} onClick={() => onOpen(project)}>
      <div className="visual-top"><span>SELECTED WORK / {project.number}</span><ArrowUpRight size={18} /></div>
      <Preview type={project.visual} />
      <div className="visual-bottom"><span>{project.type}</span><span>{project.status}</span></div>
    </button>
    <div className="project-copy">
      <div><span className="eyebrow">{project.number} / {project.type}</span><h3>{project.name}</h3></div>
      <p>{project.description}</p>
      <div className="project-card-bottom">
        <div className="tag-list">{project.stack.slice(0,4).map(x => <span key={x}>{x}</span>)}</div>
        <button className="case-link" onClick={() => onOpen(project)}>Read case study <ArrowRight size={14} /></button>
      </div>
    </div>
  </motion.article>;
}