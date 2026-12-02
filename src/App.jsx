
import './App.css'

function App() {
  const emailLink =
    'https://mail.google.com/mail/?view=cm&fs=1&to=bomsm66@gmail.com'

  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">BOMS<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">Let's Talk ↗</a>
      </nav>

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">AVAILABLE FOR OPPORTUNITIES</p>

            <h1>
              Hi, I'm <span>Boms Isaiah</span>.
              <br />
              I build digital
              <br />
              experiences.
            </h1>

            <p className="hero-description">
              I'm a Junior Software Developer focused on building
              reliable web applications with Python, Django and React.
              I enjoy turning ideas into useful digital products.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work ↗
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>

              <a
                href="/Boms_Isaiah_Miracle_CV.pdf"
                download
                className="secondary-button"
              >
                Download My CV ↓
              </a>
            </div>

            <div className="hero-location">
              <span className="status-dot"></span>
              Based in Port Harcourt, Nigeria
            </div>
          </div>

          <div className="hero-card">
            <div className="code-header">
              <span>developer.py</span>
              <span>● ● ●</span>
            </div>

            <div className="code-content">
              <p><span className="purple">class</span> Developer:</p>

              <p className="indent">
                name = <span className="green">"Boms Isaiah"</span>
              </p>

              <p className="indent">
                role = <span className="green">"Software Developer"</span>
              </p>

              <p className="indent">skills = [</p>

              <p className="indent2">
                <span className="orange">"Python"</span>,
              </p>

              <p className="indent2">
                <span className="orange">"Django"</span>,
              </p>

              <p className="indent2">
                <span className="orange">"React"</span>,
              </p>

              <p className="indent2">
                <span className="orange">"PostgreSQL"</span>
              </p>

              <p className="indent">]</p>

              <p className="indent">
                passion = <span className="green">"Building solutions"</span>
              </p>

              <p className="indent">
                ready_to_grow = <span className="purple">True</span>
              </p>
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="about section" id="about">
          <p className="section-label">01 / ABOUT ME</p>
          <h2>A little about <span>me.</span></h2>

          <p className="section-description">
            I'm an aspiring software developer and a final-year Banking
            and Finance student at Rivers State University, graduating
            in December 2026, with a strong interest in technology
            and software development.

            <br /><br />

            My journey into technology has involved learning Python,
            backend development, frontend development and working with
            AI tools. I enjoy learning by building real projects and
            finding practical solutions to everyday problems.

            <br /><br />

            My main project, SpendWise, reflects my interest in building
            useful applications that solve real-world problems.
          </p>

          <div className="about-stats">
            <div>
              <h3>01</h3>
              <p>Featured Project</p>
            </div>

            <div>
              <h3>2026</h3>
              <p>Development Journey</p>
            </div>

            <div>
              <h3>∞</h3>
              <p>Always Learning</p>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section className="section" id="skills">
          <p className="section-label">02 / MY EXPERTISE</p>
          <h2>Technologies I <span>work with.</span></h2>

          <div className="skills-grid">
            <div className="skill-card">
              <span>01</span>
              <h3>Python</h3>
              <p>Programming and backend development.</p>
            </div>

            <div className="skill-card">
              <span>02</span>
              <h3>Django & DRF</h3>
              <p>Backend systems and REST API development.</p>
            </div>

            <div className="skill-card">
              <span>03</span>
              <h3>React</h3>
              <p>Interactive frontend development.</p>
            </div>

            <div className="skill-card">
              <span>04</span>
              <h3>PostgreSQL</h3>
              <p>Relational database management.</p>
            </div>

            <div className="skill-card">
              <span>05</span>
              <h3>Git & GitHub</h3>
              <p>Version control and project collaboration.</p>
            </div>

            <div className="skill-card">
              <span>06</span>
              <h3>AI Tools</h3>
              <p>AI-assisted development and productivity.</p>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section projects" id="projects">
          <p className="section-label">03 / SELECTED WORK</p>
          <h2>Projects I've <span>built.</span></h2>

          <div className="project-card">
            <div className="project-top">
              <span className="project-tag">FEATURED PROJECT</span>
              <span className="project-number">01</span>
            </div>

            <h3>SpendWise</h3>

            <p className="project-subtitle">
              Full-Stack Personal Finance Management Application
            </p>

            <p>
              SpendWise is a finance management platform designed to help
              individuals take better control of their money. It allows
              users to record income and expenses, manage budgets, track
              event spending and monitor their financial activities from
              a personal dashboard.
            </p>

            <h4 className="feature-heading">Key Features</h4>

            <div className="project-features">
              <div>✓ User registration and authentication</div>
              <div>✓ Income and expense tracking</div>
              <div>✓ Budget creation and monitoring</div>
              <div>✓ Event expense management</div>
              <div>✓ Personal finance dashboard</div>
              <div>✓ Spending analysis</div>
            </div>

            <h4 className="feature-heading">Technology Stack</h4>

            <div className="project-tech">
              <span>Python</span>
              <span>Django REST Framework</span>
              <span>React</span>
              <span>PostgreSQL</span>
              <span>JWT Authentication</span>
              <span>Git & GitHub</span>
            </div>

            <a
              href="https://github.com/Mboms794/Spend_wise"
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              Explore Project on GitHub ↗
            </a>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="section experience">
          <p className="section-label">04 / EXPERIENCE</p>
          <h2>What I've been <span>doing.</span></h2>

          <div className="experience-card">
            <h3>Founder & Lead Instructor</h3>

            <p className="experience-company">
              Skill for Change | 2025 – Present
            </p>

            <p>
              Designing practical technology learning activities and
              guiding students through AI tools, Python, data analysis,
              frontend development and UI/UX.
            </p>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section" id="contact">
          <p className="section-label">05 / GET IN TOUCH</p>
          <h2>Let's build something <span>great.</span></h2>

          <p>
            I'm open to junior developer opportunities, collaborations
            and exciting technology projects.
          </p>

          <a
            href={emailLink}
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            Send Me an Email ↗
          </a>

          <div className="social-links">
            <a
              href="https://github.com/Mboms794"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href={emailLink}
              target="_blank"
              rel="noreferrer"
            >
              Email ↗
            </a>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 Boms Isaiah Miracle. Built with React.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App
