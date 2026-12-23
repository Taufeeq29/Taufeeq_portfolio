import { PROJECTS } from '../data/portfolioData'

export default function Projects() {
  return (
    <section id="projects">
      <div className="proj-inner">
        <div className="reveal">
          <div className="s-label">// 004 &mdash; featured work</div>
          <h2 className="s-title">Projects That Ship</h2>
        </div>
        <div className="proj-grid">
          {PROJECTS.map((proj) => (
            <div
              key={proj.name}
              className="proj-card reveal"
              style={{ transitionDelay: proj.delay }}
            >
              <div className="proj-num">{proj.num}</div>
              <span className="proj-emoji">{proj.emoji}</span>
              <h3 className="proj-name">{proj.name}</h3>
              <p className="proj-desc">{proj.desc}</p>
              <div className="proj-tags">
                {proj.tags.map((tag) => (
                  <span key={tag.label} className={`tag ${tag.color}`}>
                    {tag.label}
                  </span>
                ))}
              </div>
              <div className="proj-actions">
                <a
                  href={proj.demoUrl}
                  {...(proj.demoUrl !== '#'
                    ? { target: '_blank', rel: 'noopener noreferrer' }
                    : {})}
                  className="proj-btn demo"
                >
                  &#x26A1; Live Demo
                </a>
                <a
                  href={proj.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="proj-btn gh"
                >
                  &#x2325; GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
