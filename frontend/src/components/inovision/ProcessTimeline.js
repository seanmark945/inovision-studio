import Reveal from "./Reveal";

export default function ProcessTimeline({ steps }) {
  return (
    <div className="iv-process">
      {steps.map((s) => (
        <Reveal key={s.num} className="iv-process-step">
          <div className="iv-process-num">{s.num}</div>
          <div className="iv-process-text">
            <h3>{s.title}</h3>
            <p>{s.body}</p>
          </div>
          <div className="iv-process-image">
            <img src={s.image} alt={s.alt} loading="lazy" />
          </div>
        </Reveal>
      ))}
    </div>
  );
}
