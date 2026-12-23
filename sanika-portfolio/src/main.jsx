import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { details } from './details.js';
import './extras.css';
import { Boot, NeuralNet, Typer, AskLab, Marquee, ThemeToggle, Work, Explore, Photo, useSpotlight } from './extras.jsx';

const projects = [
  {
    number: '01', name: 'Nigrani.AI', category: 'AI & Data', type: 'Privacy · AI · Compliance',
    description: 'A real-time DPDPA compliance monitoring platform that analyses application logs, API payloads and database events to identify potential privacy violations and sensitive data exposure. I built its log processing, PII detection and data masking.',
    highlights: ['PII detection and masking', 'Rule-based compliance engine', 'Consent and retention monitoring', 'Structured logs and live dashboard'],
    stack: ['Python', 'Microsoft Presidio', 'spaCy', 'REST APIs', 'Supabase', 'Structured Logging'],
    link: 'https://github.com/atharva134kadam/NigraniAI', linkText: 'View code', demo: 'https://nigrani-ai.vercel.app/'
  },
  {
    number: '02', name: 'ShopSmart', category: 'Backend', type: 'Java Backend',
    description: 'A Java and Spring Boot application I built on my own, used as the sample organisation that Nigrani.AI monitors.',
    highlights: ['Built independently', 'Sample organisation for Nigrani.AI'],
    stack: ['Java', 'Spring Boot'],
    link: 'https://github.com/Sanika13112', linkText: 'Explore GitHub'
  },
  {
    number: '03', name: 'BlinkCompile', category: 'AI & Data', type: 'Edge AI · Model Optimization',
    description: 'An AI model optimization platform for resource-constrained edge devices. It applies quantization and pruning, validates model performance and supports export for efficient deployment.',
    highlights: ['Model size optimization', 'Quantization and pruning', 'Performance validation', 'TFLite and ONNX export'],
    stack: ['Python', 'Machine Learning', 'Quantization', 'Pruning', 'Edge AI'],
    link: 'https://github.com/Sanika13112/blinkcompile', linkText: 'View project'
  },
  {
    number: '04', name: 'KrushiMitra', category: 'AI & Data', type: 'AgriTech · Multilingual AI',
    description: 'A multilingual government-scheme platform and chatbot designed to help users discover and understand relevant agricultural and public-benefit schemes in Marathi, Hindi and English.',
    highlights: ['Government scheme chatbot', 'Multilingual interaction', 'PDF-based scheme information', 'Admin document and approval workflow'],
    stack: ['Python', 'FastAPI', 'React', 'Ollama', 'Qwen', 'Supabase'],
    link: 'https://github.com/Sanika13112', linkText: 'Explore GitHub'
  },
  {
    number: '05', name: 'ROBONAV', category: 'IoT & Embedded', type: 'Robotics · Embedded Systems',
    description: 'A voice-based department navigation robot designed to guide visitors to classrooms using line following, junction handling and obstacle detection.',
    highlights: ['Voice-based destination input', 'IR sensor line following', 'Ultrasonic obstacle detection', 'Classroom arrival announcement'],
    stack: ['ESP32', 'Arduino', 'Embedded C/C++', 'IR Sensors', 'HC-SR04', 'L298N'],
    link: 'https://github.com/Sanika13112', linkText: 'Explore GitHub'
  },
  {
    number: '06', name: 'StudyMate AI', category: 'AI & Data', type: 'NLP · Multi-Agent System',
    description: 'A local AI study assistant for engineering students. A supervisor agent routes requests to focused tools for document Q&A, revision notes, lecture transcription, quizzes, notice translation and career guidance.',
    highlights: ['AskAway document Q&A with page references', 'QuickNotes and VoiceSnap', 'BrainCheck quizzes and feedback analysis', 'Multilingual notice translation and NLP pipeline'],
    stack: ['Python', 'Flask', 'Ollama', 'Qwen 2.5', 'NLTK', 'scikit-learn', 'fastText', 'MySQL'],
    link: 'https://github.com/Sanika13112/Multi-Agent-Student-Support-System', linkText: 'View project'
  },
  {
    number: '07', name: 'EduSmart 360', category: 'Web & EdTech', type: 'EdTech · Academic ERP',
    description: 'An educational ERP concept that brings student, faculty and parent workflows into one platform. The project includes academic progress tracking, attendance, course materials, assignments, faculty timetable generation and parent-facing updates.',
    highlights: ['Student, faculty and parent portals', 'Academic progress and attendance tracking', 'Course materials and assignment management', 'Faculty timetable and leave workflows'],
    stack: ['HTML', 'CSS', 'JavaScript', 'Academic Analytics', 'Dashboard UI'],
    link: 'https://github.com/Sanika13112', linkText: 'Explore GitHub'
  },
  {
    number: '08', name: 'AI Energy Meter', category: 'IoT & Embedded', type: 'IoT · Energy Analytics · AI',
    description: 'An AI-assisted energy monitoring prototype that displays voltage, current, power and energy units, forecasts an electricity bill from a 28-day learning cycle, and includes an anomaly/fault monitor for unusual conditions.',
    highlights: ['Live electrical parameter dashboard', '28-day data training and 29th-day bill forecast simulation', 'AI-style anomaly and fault monitoring', 'Consumption trend visualisation'],
    stack: ['IoT', 'Energy Monitoring', 'JavaScript', 'Chart.js', 'Forecasting Simulation'],
    link: 'https://github.com/Sanika13112', linkText: 'Explore GitHub'
  },
];

const main = ['Nigrani.AI', 'BlinkCompile', 'KrushiMitra', 'ROBONAV', 'StudyMate AI', 'EduSmart 360', 'AI Energy Meter'];
projects.splice(0, projects.length, ...projects.filter(p => main.includes(p.name)));
projects.forEach((p, i) => { p.number = String(i + 1).padStart(2, '0'); p.more = details[p.name]; });

const skills = [
  { group: 'Programming', icon: '</>', tagline: 'Turning logic into working software', items: ['Python', 'Java', 'C++', 'SQL'], applied: 'Used across backend services, automation, data workflows and application development.', projects: 'Nigrani.AI · BlinkCompile' },
  { group: 'AI & Data', icon: '✳', tagline: 'Making information useful', items: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'NLP', 'Data Analysis'], applied: 'Model development, text processing, sentiment analysis, information extraction and model optimization.', projects: 'BlinkCompile · KrushiMitra' },
  { group: 'Backend', icon: '⌘', tagline: 'Building the systems behind the screen', items: ['FastAPI', 'Spring Boot', 'Flask', 'REST APIs'], applied: 'API design, application logic, service integration and backend development.', projects: 'KrushiMitra · Nigrani.AI' },
  { group: 'Database', icon: '▤', tagline: 'Organising and working with data', items: ['MySQL', 'Supabase'], applied: 'Relational data storage, application records, quiz history and project data management.', projects: 'Nigrani.AI · KrushiMitra' },
  { group: 'DevOps & Cloud', icon: '☁', tagline: 'Understanding how software runs', items: ['AWS', 'Docker', 'Linux'], applied: 'Cloud fundamentals, container workflows and command-line development environments.', projects: 'Cloud & deployment practice' },
  { group: 'Tools & Platforms', icon: '⚙', tagline: 'The tools that support my workflow', items: ['Git', 'GitHub', 'VS Code', 'Ollama'], applied: 'Version control, local model experimentation and day-to-day development.', projects: 'All project work' }
];

const internships = [
  { role: 'IoT Intern', company: 'AI Syntelligence', date: 'Jun – Jul 2026', place: 'Pune · Hybrid', desc: 'Worked with IoT and embedded technologies, including ESP32, Arduino IDE, Embedded C/C++, AS608 fingerprint sensor, Wi-Fi communication, HTTP APIs and MySQL.' },
  { role: 'Machine Learning Intern', company: 'Alfido Tech', date: 'Jul 2025', place: 'Virtual', desc: 'Completed project-based machine learning work involving Iris classification, animal classification and Titanic survival prediction, including preprocessing, model evaluation and project documentation.', link: 'https://github.com/Sanika13112/iris-classification' },
  { role: 'Intern', company: 'Unified Mentor', date: 'Jun – Jul 2025', place: 'Virtual', desc: 'Built a basic machine learning model to predict house prices during my first-year internship.', link: 'https://github.com/Sanika13112/House-price-prediction' }
];

const certifications = [
  { name: 'Foundational Course on Applied Machine Learning and AI', issuer: 'Confederation of Indian Industry (CII)', category: 'AI & ML', date: '08 Jul 2026', file: './certificates/cii-applied-ml-ai.webp' },
  { name: 'Introduction to Modern AI', issuer: 'Cisco Networking Academy', category: 'AI & ML', date: '10 Jun 2026', file: './certificates/introduction-to-modern-ai.pdf' },
  { name: 'Data Analytics Essentials', issuer: 'Cisco Networking Academy', category: 'Data', date: '10 Jun 2026', file: './certificates/data-analytics-essentials.pdf' },
  { name: 'Python Essentials 1', issuer: 'Cisco Networking Academy', category: 'Python', date: '28 Mar 2025', file: './certificates/python-essentials-1.pdf' },
  { name: 'Python Essentials 2', issuer: 'Cisco Networking Academy', category: 'Python', date: '28 Mar 2025', file: './certificates/python-essentials-2.pdf' }
];

function Icon({ children }) { return <span className="icon" aria-hidden="true">{children}</span>; }
function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState(0);
  const [projectFilter, setProjectFilter] = useState('All');
  const closeMenu = () => setMenuOpen(false);
  useSpotlight();
  return <>
    <Boot />
    <ThemeToggle />
    <header className="header">
      <a className="brand brand-logo" href="#home" onClick={closeMenu} aria-label="Sanika Mane home"><img src="./assets/sanika-logo.png" alt="Sanika Mane — AI/ML Engineer" /></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">☰</button>
      <nav className={menuOpen ? 'nav open' : 'nav'}>
        {['About','Skills','Experience','Projects','Achievements','Contact'].map(x => <a key={x} href={`#${x.toLowerCase()}`} onClick={closeMenu}>{x}</a>)}
      </nav>
      <a className="nav-resume" href="./Sanika-Mane-Resume.pdf" download>Download CV <span>↗</span></a>
    </header>

    <main>
      <section className="hero section" id="home">
        <NeuralNet />
        <div className="hero-glow" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> AI · JAVA · DEVOPS <span className="eyebrow-divider">/</span> ENGINEERING IDEAS INTO REALITY</div>
          <p className="intro">Curious mind. Builder's mindset.</p>
          <h1>Sanika<br/><span>Mane.</span></h1>
          <h2><Typer /></h2>
          <p className="hero-description"><strong>Open to internship opportunities in AI/ML, Python development and Java backend.</strong><br/><br/>I explore how code, data and intelligent systems come together — from language-aware AI tools to edge-ready models and practical software that solves real problems.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <span>↗</span></a>
            <a className="button secondary" href="./Sanika-Mane-Resume.pdf" download><Icon>↓</Icon> Download Resume</a>
          </div>
          <div className="socials">
            <a href="https://github.com/Sanika13112" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/sanika-mane-379b2a343/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="mailto:sanikadmane1311@gmail.com">Email ↗</a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <div className="photo-frame"><img src="./assets/sanika-profile.jpg" alt="Sanika Mane" /></div>
          <div className="float-card card-top"><span className="mini-icon">✦</span><div><b>AI & ML</b><small>Building intelligent solutions</small></div></div>
          <div className="float-card card-bottom"><span className="mini-icon">⌘</span><div><b>Developer</b><small>Always learning, always building</small></div></div>
          <div className="visual-caption">PUNE, INDIA <span>·</span> CSE / AI & ML</div>
          <div className="orbit-label orbit-label-a">MODEL / 01</div><div className="orbit-label orbit-label-b">BUILD · TEST · LEARN</div>
          <div className="signal-node node-a"></div><div className="signal-node node-b"></div><div className="signal-node node-c"></div>
        </div>
        <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span>↓</span></a>
      </section>

      <Marquee />

      <AskLab />

      <section className="section about" id="about">
        <div className="section-heading"><span className="section-index">01 / THE HUMAN BEHIND THE SYSTEMS</span><h2>Curiosity into <span>creation.</span></h2></div>
        <div className="about-grid">
          <p className="about-lead">I'm a third-year B.Tech student specializing in Computer Science and Engineering – Artificial Intelligence & Machine Learning at MIT Academy of Engineering, Alandi.</p>
          <div className="about-detail"><p>I enjoy learning new technologies and turning ideas into working projects. My interests span Python and Java development, AI/ML, natural language processing, data analysis, backend systems and embedded technologies.</p><p>I value hands-on learning, thoughtful problem-solving and building solutions with a clear purpose.</p><div className="quick-facts"><div><strong>2028</strong><small>Expected graduation</small></div><div><strong>8.21</strong><small>CGPA / 10</small></div><div><strong>Pune</strong><small>Maharashtra, India</small></div></div></div>
        </div>
        <div className="education-line"><div className="edu-mark">MIT</div><div><b>MIT Academy of Engineering</b><p>B.Tech · CSE – Artificial Intelligence & Machine Learning</p></div><span>2024 — 2028</span></div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="section-heading"><span className="section-index">02 / MY TECHNICAL UNIVERSE</span><h2>Tools are useful.<br/><span>Knowing what to build is power.</span></h2><p className="section-sub">Explore the technologies I work with and where they show up in my projects.</p></div>
        <div className="skills-showcase">
          <div className="skill-tabs" role="tablist" aria-label="Skill categories">{skills.map((skill, i) => <button key={skill.group} role="tab" aria-selected={activeSkill === i} className={activeSkill === i ? 'skill-tab active' : 'skill-tab'} onClick={() => setActiveSkill(i)}><span>{skill.icon}</span>{skill.group}<b>0{i+1}</b></button>)}</div>
          <article className="skill-feature" key={skills[activeSkill].group}>
            <div className="skill-feature-top"><span className="skill-feature-icon">{skills[activeSkill].icon}</span><span className="section-index">SKILL AREA / 0{activeSkill+1}</span></div>
            <h3>{skills[activeSkill].group}<span>.</span></h3><p className="skill-tagline">{skills[activeSkill].tagline}</p>
            <div className="skill-chip-cloud">{skills[activeSkill].items.map(item => <span key={item}>{item}</span>)}</div>
            <div className="skill-applied"><small>HOW I APPLY IT</small><p>{skills[activeSkill].applied}</p></div>
            <div className="skill-projects"><small>CONNECTED WORK</small><p>{skills[activeSkill].projects}</p></div>
          </article>
        </div>
        <p className="skills-note">A practical toolkit, strengthened through coursework, internships and hands-on projects — not just a list of buzzwords.</p>
      </section>

      <section className="section experience" id="experience">
        <div className="section-heading"><span className="section-index">03 / EXPERIENCE</span><h2>Learning by <span>doing.</span></h2></div>
        <div className="timeline">{internships.map((job, i) => <article className="timeline-item" key={job.company}><div className="timeline-marker">0{i+1}</div><div className="timeline-content"><div className="job-top"><div><h3>{job.role}</h3><h4>{job.company}</h4></div><span className="job-date">{job.date}</span></div><p>{job.desc}</p><small>{job.place}</small><br/><Work company={job.company} /></div></article>)}</div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading"><span className="section-index">04 / EXPERIMENTS THAT BECAME PROJECTS</span><h2>Ideas, meet <span>implementation.</span></h2><p className="section-sub">Seven projects across AI, NLP, backend, IoT and education technology.</p></div>
        <div className="filter-row" aria-label="Filter projects">{['All','AI & Data','IoT & Embedded','Backend','Web & EdTech'].map(category => <button key={category} className={projectFilter === category ? 'filter-chip active' : 'filter-chip'} onClick={() => setProjectFilter(category)}>{category}</button>)}</div>
        <div className="projects-list">{projects.filter(project => projectFilter === 'All' || project.category === projectFilter).map(project => <article className="project-card" key={project.number}><div className="project-number">{project.number}</div><div className="project-main"><div className="project-meta">{project.category} · {project.type}</div><h3>{project.name}</h3><p>{project.description}</p><div className="project-highlights">{project.highlights.map(h => <span key={h}>✦ {h}</span>)}</div><div className="project-tags">{project.stack.map(s => <span key={s}>{s}</span>)}</div></div><Explore project={project} /></article>)}</div>
      </section>

      <section className="section achievements" id="achievements">
        <div className="section-heading"><span className="section-index">05 / MILESTONES</span><h2>Beyond the <span>classroom.</span></h2></div>
        <div className="achievement-grid">
          <article className="achievement-card featured"><div className="award-icon">✧</div><span className="achievement-label">NATIONAL-LEVEL HACKATHON</span><h3>Rank 12 <span>/ 150 teams</span></h3><p>MIT India Hackathon 2026 · Team Vimarsha</p><small>Selected for the Grand Finale in Delhi with the Nigrani.AI / GuardRail DPDPA project.</small><Photo file={['mit-india-1.jpg', 'mit-india-2.jpg', 'mit-india-3.jpg']} title="MIT India Hackathon 2026" /></article>
          <article className="achievement-card"><div className="award-icon">⌁</div><span className="achievement-label">HACKATHON PARTICIPATION</span><h3>ADCET Hackathon <span>· Season 3</span></h3><p>Team Phoenix · BlinkCompile</p><small>Participated in the edge-device AI model optimization challenge, March 2026.</small><Photo file="adcet.jpg" title="ADCET Hackathon" /></article>
          <article className="achievement-card"><div className="award-icon">✺</div><span className="achievement-label">PROJECT COMPETITION</span><h3>AVISHKAR 2025</h3><p>MIT Academy of Engineering</p><small>Presented the Hybrid Solar–Wind Charger project.</small><Photo file={["avishkar-poster.jpg", "avishkar-team.jpg"]} title="AVISHKAR 2025 · Hybrid Solar–Wind Charger" /></article>
        </div>
        <div className="cert-row"><div><span className="section-index">CERTIFICATIONS</span><h3>Selected credentials.</h3><p className="cert-intro">A few relevant certificates in AI, data and Python.</p></div><div className="cert-list">{certifications.map(c => <a className="cert-card" key={c.name} href={c.file} target="_blank" rel="noreferrer"><span className="cert-mark">↗</span><span className="cert-copy"><b>{c.name}</b><small>{c.issuer} · {c.date}</small></span><span className="cert-open">View ↗</span></a>)}</div></div>
        <div className="clubs"><span className="section-index">CAMPUS COMMUNITIES</span><div><b>AAAI</b><small>Member · 2025–26</small></div><div><b>ASTRA</b><small>CSE-AIML student club member</small></div><div><b>Algovedas</b><small>Student club member</small></div></div>
      </section>

      <section className="section contact" id="contact">
        <div className="contact-glow" />
        <span className="section-index">06 / CONTACT</span>
        <h2>Have an idea?<br/><span>Let's connect.</span></h2>
        <p>I'm always interested in learning, collaborating and exploring meaningful opportunities in software development and AI.</p>
        <a className="button primary contact-button" href="mailto:sanikadmane1311@gmail.com">Get in touch <span>↗</span></a>
        <div className="contact-details">
          <div><small>PERSONAL EMAIL</small><a href="mailto:sanikadmane1311@gmail.com">sanikadmane1311@gmail.com</a></div>
          <div><small>COLLEGE EMAIL</small><a href="mailto:202401110047@mitaoe.ac.in">202401110047@mitaoe.ac.in</a></div>
          <div><small>LOCATION</small><span>Pune, Maharashtra, India</span></div>
        </div>
        <div className="contact-socials"><a href="https://github.com/Sanika13112" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/sanika-mane-379b2a343/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="./Sanika-Mane-Resume.pdf" download>Download Resume ↓</a></div>
      </section>
    </main>
    <footer><a className="brand" href="#home">SM<span>.</span></a><p>Designed & built with curiosity.</p><span>© {new Date().getFullYear()} Sanika Mane</span></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
