import { PRINCIPLES } from '../content';
import Reveal from './Reveal';
import SectionHead from './SectionHead';

export default function IdeaSection() {
  return (
    <section className="section idea" id="idea" aria-labelledby="idea-title">
      <div className="container">
        <SectionHead
          index="01"
          label="The idea"
          id="idea-title"
          title={<>A desktop that <span className="accent-text">adapts to you.</span></>}
        />

        <div className="idea-lead-grid">
          <p className="idea-lead">
            Your desktop is where applications, information and everyday actions meet. Deryxen’s
            goal is to bring those elements into one cohesive experience — easy to reach,
            straightforward to shape and focused by default.
          </p>
          <p className="idea-support">
            The project is being developed around clarity and practical customization, rather than
            adding visual noise. Five connected areas define the current direction.
          </p>
        </div>

        <Reveal>
          <ol className="principles">
            {PRINCIPLES.map((principle) => (
              <li className="principle" key={principle.number}>
                <span className="principle-num" aria-hidden="true">{principle.number}</span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
