import React, { useState } from "react";
import {
  ArrowUpRight,Github ,Linkedin ,Mail, Menu, X, Download, Code2,
  BriefcaseBusiness, GraduationCap, Sparkles, ExternalLink, ChevronRight,
  MapPin, FileText, Layers3, Terminal, Database, BrainCircuit
} from "lucide-react";

const profile = {
  name: "Archana",
  title: "Full Stack Developer",
  email: "sarchanapro@gmail.com", // TODO: replace with your email
  github: "https://github.com/ARCH2006", // TODO: replace with your GitHub
  linkedin: "www.linkedin.com/in/archana-s2006", // TODO: replace with your LinkedIn
  resume: "/Archana-Resume.pdf", // Add your resume to the public folder
};

const projects = [
  {
    number: "01",
    name: "DewDrop AI",
    type: "AI-powered HR screening platform",
    description: "Contributed to an AI-assisted candidate screening product during my internship. Worked on backend APIs for resume ingestion and screening-question generation, integrating language-model capabilities with candidate data storage.",
    stack: ["Python", "FastAPI", "LangChain", "Gemini API", "MongoDB"],
    details: ["Developed and maintained FastAPI endpoints", "Integrated LangChain with Gemini API for screening workflows", "Worked with MongoDB candidate data and API documentation", "Collaborated with a four-member team"],
    accent: "lavender",
    github: "",
    demo: ""
  },
  {
    number: "02",
    name: "Smart Online Coding Environment",
    type: "Browser-based coding platform",
    description: "Built a web-based coding environment with an editor, code execution integration and AI-assisted explanations. The application helps learners run code and understand program output in one place.",
    stack: ["React", "Node.js", "Express", "Monaco Editor", "Judge0", "Gemini API"],
    details: ["Integrated Monaco Editor for in-browser code editing", "Connected backend routes to Judge0 for code execution", "Added AI-powered code explanation and hint workflows", "Built the frontend and Express backend"],
    accent: "blue",
    github: "https://github.com/ARCH2006/smart-online-coding-environment",
    demo: ""
  },
  {
    number: "03",
    name: "Farmer–Retailer Marketplace",
    type: "Full-stack marketplace application",
    description: "Designed a marketplace workflow connecting farmers and retailers, with separate user roles and an administration flow. The project explores practical e-commerce features and backend integration.",
    stack: ["React", "Spring Boot", "MySQL", "Razorpay"],
    details: ["Implemented farmer, retailer and admin-oriented workflows", "Designed relational data storage with MySQL", "Worked on payment and KYC-related feature integration"],
    accent: "mint",
    github: "",
    demo: ""
  },
  {
    number: "04",
    name: "Doctor Appointment System",
    type: "Appointment management web application",
    description: "A Django-based application concept for managing doctor appointments and the related user workflow.",
    stack: ["Python", "Django", "HTML", "CSS", "MySQL"],
    details: ["Practised Django application structure and routing", "Worked on appointment-oriented CRUD workflows"],
    accent: "peach",
    github: "",
    demo: ""
  }
];

const skillGroups = [
  { title: "Languages", icon: Terminal, skills: ["Java", "Python", "JavaScript", "SQL"] },
  { title: "Frontend", icon: Layers3, skills: ["React", "HTML5", "CSS3", "Tailwind CSS"] },
  { title: "Backend", icon: Code2, skills: ["Node.js", "Express", "FastAPI", "Django · Basics", "Spring Boot · Basics"] },
  { title: "Databases & Tools", icon: Database, skills: ["MongoDB", "MySQL", "PostgreSQL", "Git", "GitHub", "Docker · Basics"] },
  { title: "Core CS", icon: BrainCircuit, skills: ["Data Structures & Algorithms", "OOP", "DBMS", "REST APIs"] },
  { title: "AI & Integrations", icon: Sparkles, skills: ["LangChain", "Gemini API", "LLM API integration"] },
];

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const nav = [["About", "#about"], ["Work", "#work"], ["Skills", "#skills"], ["Experience", "#experience"], ["Contact", "#contact"]];

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">A.</span><span>Archana<span className="brand-dot">.</span></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href={profile.resume} download><Download size={15}/> Resume</a>
        </nav>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse"></span> OPEN TO SOFTWARE ENGINEERING OPPORTUNITIES</div>
            <p className="hero-kicker">Hello, I'm {profile.name} <span className="wave">✳</span></p>
            <h1>I build digital<br/><span className="serif-accent">experiences</span> that<br/>make an impact.</h1>
            <p className="hero-description">A final-year Computer Science student and {profile.title.toLowerCase()} interested in building useful web applications and practical AI-powered solutions.</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button button-light" href="#contact">Let's connect <Mail size={16}/></a>
            </div>
            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
              <a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a>
            </div>
          </div>
          <div className="hero-art" aria-label="Abstract portfolio illustration">
            <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
            <div className="art-card card-back"><span className="tiny-label">BUILD · LEARN · ITERATE</span><div className="code-lines"><i/><i/><i/><i/><i/></div></div>
            <div className="art-card card-front">
              <div className="window-dots"><i/><i/><i/></div>
              <div className="terminal-label"><Terminal size={15}/> developer.tsx</div>
              <div className="code-snippet"><span className="code-purple">const</span> <span className="code-blue">developer</span> = {"{"}<br/><span className="indent">curiosity: <span className="code-green">"always"</span>,</span><br/><span className="indent">focus: <span className="code-green">"full stack"</span>,</span><br/><span className="indent">building: <span className="code-green">"what's next"</span></span><br/>{"}"};</div>
              <div className="terminal-bottom"><span className="terminal-status"></span> ready to build <span>↗</span></div>
            </div>
            <div className="floating-chip chip-ai"><Sparkles size={15}/> AI + Web</div>
            <div className="floating-chip chip-code"><Code2 size={15}/> Clean code</div>
            <div className="art-caption">CURIOUS BY NATURE. BUILDER BY CHOICE.</div>
          </div>
          <a className="scroll-cue" href="#about"><span></span> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner"><span>BASED IN INDIA</span><i></i><span>COMPUTER SCIENCE</span><i></i><span>FULL STACK DEVELOPMENT</span><i></i><span>APPLIED AI</span></div>
        </section>

        <section className="section-wrap section-block about-section" id="about">
          <div className="about-aside"><span className="section-index">01 / ABOUT</span><div className="about-stamp"><span>CS</span><small>ENGINEERING<br/>MINDSET</small></div></div>
          <div className="about-content">
            <SectionHeading eyebrow="A LITTLE INTRODUCTION" title={<>Turning curiosity into<br/><em>working software.</em></>} />
            <p className="about-lead">I'm a Computer Science undergraduate at Saveetha Engineering College, graduating in 2027. I enjoy understanding how applications work end to end — from a thoughtful user interface to the APIs and data models behind it.</p>
            <p className="body-copy">I've worked on full-stack projects and gained internship experience contributing to an AI-assisted HR screening product. I like learning by building, solving problems step by step, and improving the quality of what I create.</p>
            <div className="about-facts">
              <div><strong>9.0/10</strong><span>CGPA</span></div>
              <div><strong>2027</strong><span>Graduation</span></div>
              <div><strong>100+</strong><span>LeetCode problems practiced</span></div>
            </div>
          </div>
        </section>

        <section className="work-section section-block" id="work">
          <div className="section-wrap">
            <SectionHeading eyebrow="02 / SELECTED WORK" title={<>Projects built with<br/><em>purpose.</em></>} text="A selection of projects where I've explored full-stack development, backend engineering and AI integrations."/>
            <div className="project-grid">
              {projects.map((project, index) => <article className={`project-card ${project.accent}`} key={project.number}>
                <div className="project-top"><span className="project-number">{project.number} / 0{projects.length}</span><span className="project-type">{project.type}</span></div>
                <div className="project-visual">
                  {index === 0 ? <div className="mini-dashboard"><div className="mini-sidebar"><b>dew.</b><i/><i/><i/><i/></div><div className="mini-main"><div className="mini-head"><span>Candidate overview</span><b>•••</b></div><div className="mini-stat-row"><i/><i/><i/></div><div className="mini-table"><b/><b/><b/><b/></div></div></div> :
                   index === 1 ? <div className="mini-editor"><div className="editor-bar"><i/><i/><i/><span>main.py</span></div><div className="editor-content"><small>01</small><code><b>def</b> <em>solve</em>():</code><small>02</small><code>&nbsp;&nbsp;result = <strong>"build"</strong></code><small>03</small><code>&nbsp;&nbsp;<b>return</b> result</code><div className="editor-output"><span>AI EXPLANATION</span><i/><i/></div></div></div> :
                   index === 2 ? <div className="mini-market"><div className="market-top"><span>harvest.</span><b>Marketplace</b></div><div className="market-cards"><i>🌾</i><i>🥬</i><i>🍅</i></div><div className="market-lines"><b/><i/></div></div> :
                   <div className="mini-appointment"><div className="calendar-head">Appointments <span>↗</span></div><div className="calendar-grid">{Array.from({length:14},(_,i)=><i key={i} className={i===5?"selected":""}>{i+1}</i>)}</div><div className="appointment-line"/></div>}
                </div>
                <div className="project-body">
                  <div><span className="project-label">{project.type}</span><h3>{project.name}</h3></div>
                  <p>{project.description}</p>
                  <div className="tag-list">{project.stack.map(tag=><span key={tag}>{tag}</span>)}</div>
                  <button className="text-link" onClick={() => setActiveProject(project)}>Project details <ArrowUpRight size={16}/></button>
                </div>
              </article>)}
            </div>
            <p className="project-note"><span>NOTE</span> Some projects are academic or learning projects. Links are included only where a public repository is available.</p>
          </div>
        </section>

        <section className="section-wrap section-block skills-section" id="skills">
          <SectionHeading eyebrow="03 / TOOLKIT" title={<>Tools I use to<br/><em>bring ideas to life.</em></>} text="A practical toolkit built through coursework, projects and hands-on development."/>
          <div className="skills-grid">
            {skillGroups.map(group => <div className="skill-card" key={group.title}><div className="skill-heading"><group.icon size={19}/><h3>{group.title}</h3></div><div className="skill-pills">{group.skills.map(skill=><span key={skill}>{skill}</span>)}</div></div>)}
          </div>
          <div className="skills-footnote"><Sparkles size={16}/> I keep expanding this toolkit through projects and consistent practice.</div>
        </section>

        <section className="experience-section section-block" id="experience">
          <div className="section-wrap">
            <SectionHeading eyebrow="04 / EXPERIENCE & EDUCATION" title={<>Learning by doing.<br/><em>Growing with intent.</em></>}/>
            <div className="timeline">
              <article className="timeline-item">
                <div className="timeline-date">JUL 2025 — AUG 2025</div><div className="timeline-marker"><BriefcaseBusiness size={17}/></div>
                <div className="timeline-content"><span className="timeline-type">INTERNSHIP · AI PRODUCT DEVELOPMENT</span><h3>AI Product Developer Intern</h3><h4>6S Consulting · Chennai</h4><p>Contributed to DewDrop AI, an AI-assisted HR screening product, as part of a four-member team.</p><ul><li>Built and maintained FastAPI endpoints for application screening workflows.</li><li>Integrated LangChain and Gemini API for resume-related screening question generation.</li><li>Worked with MongoDB candidate data, debugging and API documentation.</li><li>Collaborated through stand-ups, code reviews and sprint activities.</li></ul><div className="tag-list"><span>FastAPI</span><span>Python</span><span>LangChain</span><span>Gemini API</span><span>MongoDB</span></div></div>
              </article>
              <article className="timeline-item">
                <div className="timeline-date">2023 — MAY 2027</div><div className="timeline-marker"><GraduationCap size={18}/></div>
                <div className="timeline-content"><span className="timeline-type">EDUCATION</span><h3>B.E. Computer Science and Engineering</h3><h4>Saveetha Engineering College</h4><p>CGPA: 9.0/10 · Expected graduation: May 2027</p><p>Building a strong foundation in computer science while applying concepts through software projects and coding practice.</p></div>
              </article>
            </div>
            <div className="cert-row"><div><span className="timeline-type">CERTIFICATION HIGHLIGHT</span><h3>NPTEL — Data Analytics with Python</h3><p>Scored 83%</p></div><div className="cert-score">83<span>%</span></div></div>
            <div className="research-note"><FileText size={18}/><p><strong>Research:</strong> Co-authored a paper accepted for ICISML 2026 (Paper ID 503), listed in AIP Conference Proceedings. Add the final publication link here once available.</p></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="eyebrow">05 / WHAT'S NEXT?</span>
            <h2>Have a problem<br/>worth <em>building for?</em></h2>
            <p>I'm interested in software engineering opportunities where I can contribute, keep learning and build useful products with a thoughtful team.</p>
            <a className="button button-white" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={17}/></a>
            <div className="contact-bottom"><span>LET'S MAKE SOMETHING USEFUL.</span><span>CHENNAI, INDIA · OPEN TO OPPORTUNITIES</span></div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">A.</span><span>Archana<span className="brand-dot">.</span></span></a><span>Designed & built with care · {new Date().getFullYear()}</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>

      {activeProject && <div className="modal-backdrop" onClick={() => setActiveProject(null)} role="presentation"><div className="project-modal" role="dialog" aria-modal="true" aria-label={`${activeProject.name} details`} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close"><X/></button><span className="eyebrow">PROJECT {activeProject.number}</span><h2>{activeProject.name}</h2><p>{activeProject.description}</p><h3>What I worked on</h3><ul>{activeProject.details.map(detail=><li key={detail}>{detail}</li>)}</ul><div className="tag-list">{activeProject.stack.map(tag=><span key={tag}>{tag}</span>)}</div><div className="modal-actions">{activeProject.github && <a className="button button-dark" href={activeProject.github} target="_blank" rel="noreferrer">View GitHub <Github size={16}/></a>}{activeProject.demo && <a className="button button-light" href={activeProject.demo} target="_blank" rel="noreferrer">Live demo <ExternalLink size={16}/></a>}</div></div></div>}
    </div>
  );
}

export default App;