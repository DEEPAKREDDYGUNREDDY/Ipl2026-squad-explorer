import '../App.css'

function About() {
  return (
    <div className="about-page">
      {/* Hero section */}
      <div className="about-hero">
        <span className="about-tag">ABOUT THIS PROJECT</span>
        <h1>IPL 2026 Squad Explorer</h1>
        <p className="about-sub">
          A React-based web application to explore IPL teams, squads, and player statistics for the 2026 season.
        </p>
      </div>

      {/* What this project does */}
      <section className="about-section">
        <h2>What it does</h2>
        <p>
          Browse all 10 IPL franchises, view complete squads with playing 11s, filter cricketers by role, 
          and dive into detailed player statistics. Built to make IPL data accessible with a clean, modern interface.
        </p>
      </section>

      {/* Features grid */}
      <section className="about-section">
        <h2>Features</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <span className="feature-icon">🏏</span>
            <h3>All 10 IPL Teams</h3>
            <p>Full team lineup with playing 11, squad strength, and championship history.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">👥</span>
            <h3>110 Player Database</h3>
            <p>Every player across all squads with role, team, and career statistics.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🔍</span>
            <h3>Role-based Filtering</h3>
            <p>Filter players by Batsmen, Bowlers, All-rounders with instant pagination.</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">📊</span>
            <h3>Player Stats Pages</h3>
            <p>Deep-dive into career numbers — matches, runs, strike rate, economy, milestones.</p>
          </div>
        </div>
      </section>

      {/* Tech stack */}
      <section className="about-section">
        <h2>Built with</h2>
        <div className="tech-stack">
          <span className="tech-pill">React</span>
          <span className="tech-pill">React Router</span>
          <span className="tech-pill">Vite</span>
          <span className="tech-pill">JavaScript</span>
          <span className="tech-pill">CSS3</span>
        </div>
      </section>

      {/* Creator */}
      <section className="about-section about-creator">
        <h2>Created by</h2>
        <div className="creator-card">
          <div className="creator-avatar">DR</div>
          <div className="creator-info">
            <h3>Deepak Reddy Gunreddy</h3>
            <p>MS Applied Computer Science · Southeast Missouri State University</p>
            <div className="creator-links">
              <a href="https://github.com/DEEPAKREDDYGUNREDDY" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href="https://linkedin.com/in/deepakreddy77/" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <p className="about-disclaimer">
        This is a personal learning project. Not affiliated with BCCI or IPL. 
        All team logos and data are used for educational purposes.
      </p>
    </div>
  )
}

export default About