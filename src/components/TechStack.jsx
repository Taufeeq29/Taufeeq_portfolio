import { ORBIT_TECHS } from '../data/portfolioData'

export default function TechStack() {
  return (
    <section id="techstack">
      <div className="reveal">
        <div className="s-label">// 005 &mdash; tech universe</div>
        <h2 className="s-title">My Tech Stack</h2>
      </div>
      <div className="orbit-scene reveal">
        <div className="orbit-hub">
          My
          <br />
          Stack
        </div>
        <div className="or or1" />
        <div className="or or2" />
        <div className="or or3" />
        {ORBIT_TECHS.map((tech) => (
          <div key={tech.label} className="ot" style={tech.style}>
            <span>{tech.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
