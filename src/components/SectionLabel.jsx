export default function SectionLabel({children,dark=false}) {
  return <div className={`section-label ${dark ? "section-label-dark" : ""}`}><span />{children}</div>;
}