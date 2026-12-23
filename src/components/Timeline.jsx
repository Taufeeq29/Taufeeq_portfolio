import { TIMELINE_ITEMS } from '../data/portfolioData'

export default function Timeline() {
  return (
    <section id="timeline">
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div className="reveal" style={{ textAlign: 'center' }}>
          <div className="s-label">// 003 &mdash; journey</div>
          <h2 className="s-title">Education &amp; Experience</h2>
        </div>
        <div className="tl-inner">
          {TIMELINE_ITEMS.map((item) => (
            <div key={item.role} className="tl-item">
              <div className="tl-left">
                <div className={`tl-dot ${item.dotClass}`} />
                {item.lineClass && <div className={`tl-line ${item.lineClass}`} />}
              </div>
              <div className="tl-card">
                <div className="tl-period">{item.period}</div>
                <div className="tl-role">{item.role}</div>
                <div className="tl-org">{item.org}</div>
                <div className="tl-desc">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
