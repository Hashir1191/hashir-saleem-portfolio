import {useEffect} from "react";
import {ArrowUpRight,X} from "lucide-react";

export default function CaseStudyModal({project,onClose}) {
  useEffect(() => {
    if (!project) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown",key);
    return () => {
      document.body.style.overflow = old;
      window.removeEventListener("keydown",key);
    };
  },[project,onClose]);
  if (!project) return null;
  return <div className="case-overlay" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="case-panel" role="dialog" aria-modal="true" aria-labelledby="case-title">
      <div className="case-panel-top"><span>CASE STUDY / {project.number}</span><button onClick={onClose} aria-label="Close case study"><X /></button></div>
      <div className="case-panel-content">
        <span className="eyebrow">{project.type}</span>
        <h2 id="case-title">{project.name}<em>.</em></h2>
        <p className="case-lede">{project.description}</p>
        <span className="case-status">{project.status}</span>
        <div className="case-detail-grid">
          {[["THE CONTEXT",project.challenge],["MY ROLE",project.role],["THE APPROACH",project.approach],["WHERE IT STANDS",project.outcome]].map(([t,d]) => <div key={t}><b>{t}</b><p>{d}</p></div>)}
        </div>
        <div className="case-tech"><b>TECHNOLOGIES & AREAS</b><div>{project.stack.map(x => <span key={x}>{x}</span>)}</div></div>
        <a className="case-repo-link" href={project.href} target="_blank" rel="noreferrer">Explore related work <ArrowUpRight size={16} /></a>
      </div>
    </section>
  </div>;
}