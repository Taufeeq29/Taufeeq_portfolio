import { SKILL_CATEGORIES } from '../data/portfolioData'

export default function Skills() {
  return (
    <section id="skills">
      <div className="skills-inner">
        <div className="reveal" style={{ textAlign: 'center' }}>
          <div className="s-label">// 002 &mdash; expertise</div>
          <h2 className="s-title">Skills &amp; Technologies</h2>
        </div>
        <div className="skills-cats">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="sk-card reveal"
              style={{ transitionDelay: cat.delay }}
            >
              <span className="sk-icon">{cat.icon}</span>
              <div className="sk-cat-title">{cat.title}</div>
              {cat.items.map((item) => (
                <div key={item.name} className="sk-item">
                  <div className="sk-row">
                    <span className="sk-name">{item.name}</span>
                    <span className="sk-pct">{item.pct}%</span>
                  </div>
                  <div className="sk-bar">
                    <div className="sk-fill" data-w={item.pct} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
