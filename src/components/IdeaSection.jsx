import { PRINCIPLES } from '../content';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

export default function IdeaSection() {
  return (
    <section className="section idea" id="philosophy" aria-labelledby="philosophy-title">
      <div className="container idea-layout">
        <div className="idea-left">
          <SectionHead
            index="01"
            label="Philosophy"
            id="philosophy-title"
            title={<>A Windows dock that <span className="accent-text">stays out of the way.</span></>}
          />

          <p className="idea-lead">
            Your desktop is where applications, running tasks, and system signals meet. Deryxen
            unifies those surfaces into one coherent workspace — responsive when you reach for it,
            calm when you focus.
          </p>

          <p className="idea-support">
            Built around clear separation of concerns: pure Rust core logic, isolated Windows APIs,
            and a crisp Tauri 2 presentation layer.
          </p>
        </div>

        <Reveal className="idea-right">
          <ol className="principles">
            {PRINCIPLES.map((principle) => (
              <li className="principle" key={principle.number}>
                <span className="principle-num" aria-hidden="true">{principle.number}</span>
                <div className="principle-body">
                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
