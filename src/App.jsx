
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, FileText, ExternalLink } from 'lucide-react';
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('home');
  const sendEmail = (e) => {
  e.preventDefault();

  emailjs.sendForm(
    'service_nfyjwn4',
    'template_jfyg9r4',
    e.target,
    'uK5vP1CKh8aruKuze'
  )
  .then(() => {
    alert('Message sent successfully!');
    e.target.reset();
  })
  .catch((error) => {
    console.error('Email error:', error);
    alert('Failed to send message. Please try again.');
  });
};
  return (
    <div className={`portfolio ${activePage === 'resume' ? 'resume-mode' : ''}`}>

    
<nav className="navbar">
  <div className="nav-links">
    <a href="#home" className={activePage === 'home' ? 'active' : ''}
      onClick={() => setActivePage('home')}>Home</a>

    <a href="#about" className={activePage === 'about' ? 'active' : ''}
      onClick={() => setActivePage('about')}>About</a>

    <a href="#resume" className={activePage === 'resume' ? 'active' : ''}
      onClick={() => setActivePage('resume')}>Resume</a>

    <a href="#skills" className={activePage === 'skills' ? 'active' : ''}
      onClick={() => setActivePage('skills')}>Skills</a>

    <a href="#projects" className={activePage === 'projects' ? 'active' : ''}
      onClick={() => setActivePage('projects')}>Projects</a>

    <a href="#certifications" className={activePage === 'certifications' ? 'active' : ''}
      onClick={() => setActivePage('certifications')}>Certifications</a>

    <a href="#contact" className={activePage === 'contact' ? 'active' : ''}
      onClick={() => setActivePage('contact')}>Contact</a>
  </div>
</nav>


      <section id="home" className="hero">
        <div className="availability">
          <span>NEW</span> Open to Job Opportunities
        </div>

        <h1>
          Hello, I'm <span>Tharushi</span>
          
        </h1>

        <h2>
          BSc(Hons) Computing Undergraduate | Aspiring Software Developer &amp; QA Engineer
        </h2>

        <p>
          Passionate about building useful software solutions,
          exploring new technologies, and ensuring software quality
          through testing and problem-solving.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary">View My Work →</a>
          <a href="mailto:tharushidevindi@gmail.com" className="btn secondary">
  ✉ Contact Me
</a>
        </div>
      </section>

     <section id="about" className="section">
  <div className="about-content">

    <div className="profile-placeholder">
      <img src="/profile.jpeg" alt="Tharushi Devindi" />
    </div>

    <div className="about-text">
      <h2 className="section-title about-title">About Me</h2>

      <h3>Who Am I?</h3>

      <p>
        I am a final-year Software Engineering student at National Institute
        of Business Management (NIBM), with a strong interest in Software
        Development and Quality Assurance. I am currently working as a
        Software Developer Intern at the IT Unit of Sri Lanka Land Development
        Corporation (SLLDC), where I gain practical experience in software
        development and apply my academic knowledge to real-world projects.
      </p>

      <p>
        I am passionate about developing efficient, reliable, and user-friendly
        software solutions while ensuring software quality through testing
        and problem-solving. My interests include software development,
        manual testing, test case design, defect identification, and debugging.
        I enjoy learning new technologies, collaborating with team members,
        and continuously improving my technical & problem-solving skills.
        I am eager to further develop my expertise in Software Development
        and Quality Assurance while contributing to meaningful software projects.
      </p>

      <div className="education-card">
        <h3>🎓 Education</h3>
        <p>BSc(Hons) in Computing - Undergraduate</p>
        <p className="muted">National Institute of Business Management (NIBM)</p>
        <p className="muted">Coventry University</p>
        <p className="muted">2023 - Present</p>
      </div>

      <div className="connect-section">
        <h3>Connect With Me</h3>

        <div className="social-links">
          <a href="mailto:tharushidevindi@gmail.com"><Mail /></a>

          <a href="https://github.com/T123-dew"
             target="_blank" rel="noreferrer">GH</a>

          <a href="https://www.linkedin.com/in/tharushi-devindi-4856a9341/"
             target="_blank" rel="noreferrer">in</a>
        </div>

        <a
          href="#resume"
          className="resume-btn"
          onClick={() => setActivePage('resume')}
        >
          <FileText size={18} />
          View Resume
        </a>
      </div>
    </div>
  </div>
</section>

      
{activePage === 'resume' && (
  <section id="resume" className="section resume-section">

  <div className="resume-layout">

    {/* LEFT SIDE */}
    <div className="resume-left">

      
<h2 className="resume-main-title">
  Resume of
  <br />
  <span>Tharushi Devindi</span>
</h2>

      <p className="resume-description">
        Software Engineering student focused on building reliable
        and user-friendly software through software development,
        careful testing, problem-solving and collaborative project work.
      </p>

      <div className="resume-details">

        <div className="resume-detail-card">
          <h4>ROLE</h4>
          <p>Software Developer Intern</p>
        </div>

        <div className="resume-detail-card">
          <h4>LOCATION</h4>
          <p>Sri Lanka</p>
        </div>

        <div className="resume-detail-card">
          <h4>STACK</h4>
          <p>Java · Python · JavaScript · React</p>
        </div>

        <div className="resume-detail-card">
          <h4>AVAILABILITY</h4>
          <p>Job Opportunities</p>
        </div>

      </div>

      <div className="resume-file-card">
        <div>
          <h3>Software Developer & QA Resume</h3>
          <p>Tharushi_Devindi_CV.pdf</p>
          <span>Last Updated: 2026</span>
        </div>

        <div className="resume-file-actions">
          <a href="/resume.pdf" target="_blank" rel="noreferrer">
            Preview ↗
          </a>

          <a href="/resume.pdf" download>
            Download ↓
          </a>
        </div>
      </div>

    </div>

    {/* RIGHT SIDE */}
    <div className="resume-right">

      <div className="resume-preview-heading">
        <h3>Resume Preview</h3>

        <a href="/resume.pdf" target="_blank" rel="noreferrer">
          Open Full Screen ↗
        </a>
      </div>

      <iframe
  className="resume-pdf-frame"
  src="/resume.pdf"
  title="Tharushi Devindi Resume"
/>
    </div>

  </div>

  </section>
)}


 
    
<section id="skills" className="section">
  <h2 className="section-title">Technical Skills</h2>

  <div className="skills-grid">

    <div className="skill-card">
      <div className="skill-icon">⌨</div>
      <h3>Programming & Web Development</h3>
      <div className="skill-list">
        <span>Java</span>
        <span>C#</span>
        <span>JavaScript</span>
        <span>Swift</span>
        <span>React.js</span>
        <span>HTML & CSS</span>
        <span>Spring Boot</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">◈</div>
      <h3>Data Analytics</h3>
      <div className="skill-list">
        <span>Python (Pandas, NumPy)</span>
        <span>SQL & Data Cleaning</span>
        <span>Power BI Dashboards</span>
        <span>Statistical Analysis</span>
        <span>Excel</span>
        <span>Data Visualization</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">✓</div>
      <h3>QA & Testing</h3>
      <div className="skill-list">
        <span>Software Testing</span>
        <span>Test Case Design</span>
        <span>Bug Identification</span>
      </div>
    </div>

    <div className="skill-card">
      <div className="skill-icon">▤</div>
      <h3>Database & Tools</h3>
      <div className="skill-list">
        <span>MySQL/MongoDB</span>
        <span>Git & GitHub</span>
        <span>Visual Studio Code</span>
        <span>Flutter/Figma</span>
        <span>Google Colab</span>
      </div>
    </div>

  </div>
</section>


     <section id="projects" className="section">
  <h2 className="section-title">My Projects</h2>
  <p className="section-description">
    Some of the projects I have worked on during my academic journey.
  </p>

  <div className="projects-grid">

    {/* Project 01 */}
    <div className="project-card">
      <h3>
        UrbanFood – E-Commerce Marketplace
       <a href="https://github.com/sithushidesilva/UrbanFood-DM2cw" target="_blank" rel="noreferrer">
  <ExternalLink size={18} />
</a>
      </h3>

      <span className="project-category">
        ACADEMIC GROUP PROJECT, JUNE – AUGUST 2025
      </span>

      <p>
        An e-commerce marketplace connecting urban farmers, local producers,
        and consumers. Customers can browse products, manage shopping carts,
        and submit reviews, while farmers can manage products, images,
        quantities, and prices.
      </p>

      <div className="project-tech-list">
        <span>C#</span>
        <span>Oracle Database</span>
        <span>SQL</span>
        <span>PL/SQL</span>
        <span>Triggers</span>
        <span>Sequences</span>
      </div>
    </div>

    {/* Project 02 */}
    <div className="project-card">
      <h3>
        Game Hub – Full-Stack Project
        <a href="https://github.com/Yasirujm/pdsa2-cw" target="_blank" rel="noreferrer">
  <ExternalLink size={18} />
</a>
      </h3>

      <span className="project-category">
        FULL-STACK TEAM PROJECT, MARCH – MAY 2026
      </span>

      <p>
        A full-stack platform designed to make learning Data Structures
        and Algorithms interactive through games and visual simulations.
        Features algorithm visualizations and performance comparisons
        using various algorithms.
      </p>

      <div className="project-tech-list">
        <span>Next.js</span>
        <span>React</span>
        <span>Spring Boot</span>
        <span>Java</span>
        <span>MySQL</span>
        <span>Algorithms</span>
      </div>
    </div>

    {/* Project 03 */}
    <div className="project-card">
      <h3>
        Campus Circle – Mobile Application
        <a href="https://github.com/sithushidesilva/Campus_Circle---Mental-Health-Support-Mobile-App" target="_blank" rel="noreferrer">
  <ExternalLink size={18} />
</a>
      </h3>

      <span className="project-category">
        SECOND YEAR FINAL PROJECT, AUGUST 2025 – JANUARY 2026
      </span>

      <p>
        A student mental wellness application featuring anonymous peer
        support, AI-powered mood tracking, community spaces, guided
        wellness exercises, and emergency hotline information.
      </p>

      <div className="project-tech-list">
        <span>Flutter</span>
        <span>Android Studio</span>
        <span>Node.js</span>
        <span>MongoDB</span>
      </div>
    </div>

    {/* Project 04 */}
<div className="project-card">
  <h3>
    Multimedia File Search Engine
    <a
      href="https://github.com/T123-dew/Multimedia-File-Search-Engine-Portfolio"
      target="_blank"
      rel="noreferrer"
    >
      <ExternalLink size={18} />
    </a>
  </h3>

  <span className="project-category">
    WEB APPLICATION
  </span>

  <p>
    A web-based application designed to simplify the storage,
    management, and searching of multimedia files and book-related
    documents. Features include file uploads, keyword-based search,
    PDF text search, file previews, downloads, and book management.
  </p>

  <div className="project-tech-list">
    <span>React.js</span>
    <span>Java 21</span>
    <span>Spring Boot</span>
    <span>MySQL</span>
    <span>Apache PDFBox</span>
    <span>Maven</span>
  </div>
</div>

  </div>
</section>
     <section id="certifications" className="section">
  <h2 className="section-title">Certifications</h2>

  <p className="section-description">
    Professional certifications and achievements.
  </p>

  <div className="certifications-grid">

    <div className="certification-card">
      <span className="certificate-date">Nov 2026</span>
      <h3>SQL (Intermediate)</h3>
      <p>HackerRank</p>
      <span className="certificate-skill">SQL</span>
      <a
        href="https://www.linkedin.com/in/tharushi-devindi-4856a9341/overlay/Certifications/1313459988/treasury/?profileId=ACoAAFW1wWUBZ7yoQUfl9plQK7mBTcEML-H1fNI"
        target="_blank"
        rel="noreferrer"
      >
        View Certificate ↗
      </a>
    </div>

    <div className="certification-card">
      <span className="certificate-date">Nov 2026</span>
      <h3>SQL (Basic)</h3>
      <p>HackerRank</p>
      <span className="certificate-skill">MySQL</span>
      <a
        href="https://www.linkedin.com/in/tharushi-devindi-4856a9341/overlay/Certifications/1313310867/treasury/?profileId=ACoAAFW1wWUBZ7yoQUfl9plQK7mBTcEML-H1fNI"
        target="_blank"
        rel="noreferrer"
      >
        View Certificate ↗
      </a>
    </div>

    <div className="certification-card">
      <span className="certificate-date">Sep 2026</span>
      <h3>Python Programming Certificate</h3>
      <p>Sololearn</p>
      <span className="certificate-skill">Python</span>
      <a
        href="https://www.linkedin.com/in/tharushi-devindi-4856a9341/overlay/Certifications/1108542391/treasury/?profileId=ACoAAFW1wWUBZ7yoQUfl9plQK7mBTcEML-H1fNI"
        target="_blank"
        rel="noreferrer"
      >
        View Certificate ↗
      </a>
    </div>

    <div className="certification-card">
      <span className="certificate-date">Jan 2026</span>
      <h3>Cloud 101: Powered by AWS</h3>
      <p>AWS Student Builder Group at NIBM</p>
      <span className="certificate-skill">Amazon Web Services</span>
      <a
        href="https://www.linkedin.com/in/tharushi-devindi-4856a9341/overlay/Certifications/61449225/treasury/?profileId=ACoAAFW1wWUBZ7yoQUfl9plQK7mBTcEML-H1fNI"
        target="_blank"
        rel="noreferrer"
      >
        View Certificate ↗
      </a>
    </div>

    <div className="certification-card">
      <span className="certificate-date">Nov 2025</span>
      <h3>Certified Software Quality Assurance Tester</h3>
      <p>FSD Academy</p>
      <span className="certificate-skill">Software Testing</span>
      <a
        href="https://www.linkedin.com/in/tharushi-devindi-4856a9341/overlay/Certifications/1966943458/treasury/?profileId=ACoAAFW1wWUBZ7yoQUfl9plQK7mBTcEML-H1fNI"
        target="_blank"
        rel="noreferrer"
      >
        View Certificate ↗
      </a>
    </div>

  </div>
</section>

     
<section id="contact" className="section contact">
  

  <div className="contact-container">

    {/* LEFT SIDE */}
    <div className="contact-info">
      <h3>CONNECT<br />WITH ME</h3>

      <p>
        Open to collaborative projects and hands-on learning
        opportunities. Let's build the future together.
      </p>

      <div className="contact-links">
        <a href="mailto:tharushidevindi@gmail.com">
          <strong>EMAIL</strong>
          <span>tharushidevindi@gmail.com</span>
        </a>

        <a
          href="https://www.linkedin.com/in/tharushi-devindi-4856a9341/"
          target="_blank"
          rel="noreferrer"
        >
          <strong>LINKEDIN</strong>
          <span>Tharushi Devindi</span>
        </a>

        <a
          href="https://github.com/T123-dew"
          target="_blank"
          rel="noreferrer"
        >
          <strong>GITHUB</strong>
          <span>T123-dew</span>
        </a>
      </div>
    </div>

    {/* RIGHT SIDE */}
    <form className="contact-form" onSubmit={sendEmail}>
      <div className="contact-input-row">
        <div className="contact-field">
          <label>FIRST NAME</label>
          <input type="text" name="first_name" placeholder="First Name" required />
        </div>

        <div className="contact-field">
          <label>LAST NAME</label>
          <input type="text" name="last_name" placeholder="Last Name" required />
        </div>
      </div>

      <div className="contact-field">
        <label>EMAIL ADDRESS</label>
        <input type="email" name="user_email" placeholder="Email Address" required />
      </div>

      <div className="contact-field">
        <label>MESSAGE</label>
        <textarea name="message" rows="5" placeholder="Message..." required />
      </div>

      <button type="submit" className="btn primary">
        SEND MESSAGE →
      </button>
    </form>

  </div>
</section>

      <footer>
        <p>© 2026 Tharushi Devindi. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default App
