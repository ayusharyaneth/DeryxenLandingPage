export default function SectionHead({ index, label, title, lead, id, className = '' }) {
  return (
    <div className={`section-head ${className}`.trim()}>
      <p className="section-index">
        <span className="idx-num">{index}</span>
        <span className="idx-slash" aria-hidden="true">/</span>
        <span>{label}</span>
      </p>
      <h2 id={id}>{title}</h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </div>
  );
}
