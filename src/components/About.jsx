import { STATS } from '../data/portfolioData'

export default function About() {
  return (
    <section id="about">
      <div className="about-grid">
        <div className="about-img-wrap reveal-l">
          <div className="about-img-outer">
            <div className="about-img-inner">
              <img
                className="about-photo"
                src="/taufeeq-photo.jpg"
                alt="Taufeeq Rahman"
              />
              <div className="about-img-overlay" />
              <div className="scan" />
            </div>
          </div>
          <div className="about-chip">
            <div className="about-chip-lbl">Current Status</div>
            <div className="about-chip-val">&#x1F7E2; Open to Work</div>
          </div>
        </div>

        <div className="reveal-r">
          <div className="s-label">// 001 &mdash; about me</div>
          <h2 className="s-title">
            The Developer
            <br />
            Behind The Code
          </h2>
          <p className="about-text">
            I am Taufeeq Rahman, a Software Engineer with a strong passion for Full Stack
            Development and emerging AI technologies. I enjoy building complete web applications
            that solve practical problems and create meaningful user experiences.
            <br />
            <br />
            I have experience developing real-world projects using React, JavaScript, Spring Boot,
            Python, SQL, and modern web technologies. During my internship as a Full Stack Trainee,
            I worked on application development, APIs, database operations, and system optimization.
            <br />
            <br />
            Beyond academics, I constantly explore AI and machine learning because I believe future
            software will be deeply integrated with intelligent systems.
          </p>
          <div className="stats-grid">
            {STATS.map((stat) => (
              <div key={stat.label} className="stat-card">
                <div className="stat-num">{stat.num}</div>
                <div className="stat-lbl">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
