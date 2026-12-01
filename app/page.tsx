import { MotionController } from './motion-controller';
import { ThemeToggle } from './theme-toggle';
import Image from 'next/image';
import { FaBookOpen, FaCompass, FaGamepad, FaGithub, FaLinkedinIn, FaMountain, FaXTwitter } from 'react-icons/fa6';

const projects = [
  { number: '01', title: 'MERN Authentication', kicker: 'Featured full-stack build', description: 'A complete authentication flow with JWT sessions, protected routes, and a React-to-Express architecture backed by MongoDB.', tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'], repo: 'https://github.com/Jagrat567/mern-authentication', live: 'https://authentication-app-xi-eosin.vercel.app', image: '/projects/mern-authentication.png', imageAlt: 'MERN Authentication application home screen', accent: 'lime' },
  { number: '02', title: 'Password Manager', kicker: 'Product utility', description: 'A focused React application for managing credentials through a clear, usable interface with a fast Vite-powered frontend.', tags: ['React', 'Vite', 'JavaScript', 'UX'], repo: 'https://github.com/Jagrat567/password-manager', live: 'https://lockin-project.vercel.app', image: '/projects/password-manager.png', imageAlt: 'Lockin password manager application interface', accent: 'violet' },
  { number: '03', title: 'Todo Workspace', kicker: 'State & CRUD', description: 'A compact productivity app demonstrating React state management and the complete create, read, update, and delete lifecycle.', tags: ['React', 'Vite', 'CRUD', 'State'], repo: 'https://github.com/Jagrat567/Todo-app', image: '/projects/todo-workspace.png', imageAlt: 'Todo workspace application with three example tasks', accent: 'cyan' },
];

const marqueeTech = ['JAVASCRIPT', 'REACT', 'NEXT.JS', 'NODE.JS', 'EXPRESS', 'MONGODB', 'REST APIs', 'GIT', 'DOCKER'];

const skills = [
  { index: '01', title: 'Frontend', items: ['JavaScript', 'React', 'Next.js', 'HTML5', 'CSS3', 'Responsive UI'] },
  { index: '02', title: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'JWT Auth', 'MongoDB'] },
  { index: '03', title: 'Workflow', items: ['Git & GitHub', 'Vite', 'Docker', 'Vercel', 'API Integration'] },
  { index: '04', title: 'Exploring', items: ['Data Structures', 'Algorithms', 'AI Integration', 'Open Source'] },
];

const socialLinks = [
  { name: 'GitHub', handle: '@Jagrat567', description: 'Source code, experiments, and the complete project archive.', href: 'https://github.com/Jagrat567', number: '01', icon: FaGithub },
  { name: 'LinkedIn', handle: 'Jagrat Bisht', description: 'Professional updates, experience, and new opportunities.', href: 'https://www.linkedin.com/in/jagrat-bisht-253772416/', number: '02', icon: FaLinkedinIn },
  { name: 'X / Twitter', handle: '@jai_dev5', description: 'Learning in public, development notes, and ideas in progress.', href: 'https://x.com/jai_dev5', number: '03', icon: FaXTwitter },
];

const hobbies = [
  { number: '01', title: 'Gaming', description: 'Worlds, challenges, and a little friendly competition.', icon: FaGamepad },
  { number: '02', title: 'Mountains', description: 'The best place to slow down, think clearly, and reset.', icon: FaMountain },
  { number: '03', title: 'Reading', description: 'Technology, ideas, and stories that expand the frame.', icon: FaBookOpen },
  { number: '04', title: 'Exploring', description: 'New places, new tools, and unfamiliar rabbit holes.', icon: FaCompass },
];

export default function Home() {
  return (
    <main>
      <MotionController />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Jagrat Bisht, home">JB<span>.</span></a>
        <nav aria-label="Primary navigation"><a href="#work">Work</a><a href="#skills">Skills</a><a href="#about">About</a><a href="#links">Links</a></nav>
        <div className="header-actions"><ThemeToggle /><a className="header-cta" href="mailto:jagratbisht60@gmail.com">Let&apos;s talk <span>↗</span></a></div>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <div className="hero-intro"><div className="eyebrow"><i /> Available for opportunities</div><p>Computer science student.<br />Building full-stack products.</p></div>
          <h1><span className="hero-title-mask"><span className="hero-title-line"><span className="accent-word">JAGRAT</span></span></span><span className="hero-title-mask"><span className="hero-title-line">BISHT</span></span></h1>
          <p className="hero-lede">I design and build useful web products—from thoughtful interfaces to APIs, authentication, and data.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore selected work <span>↓</span></a>
            <a className="button button-ghost" href="https://github.com/Jagrat567" target="_blank" rel="noreferrer">GitHub profile <span>↗</span></a>
          </div>
        </div>
        <aside className="profile-card" aria-label="Profile summary">
          <div className="portrait-wrap"><Image src="/portrait-golden-gate.png" width={1254} height={1254} sizes="(max-width: 760px) 92vw, 326px" priority alt="Illustrated portrait of Jagrat Bisht with the Golden Gate Bridge" /><span className="availability-dot" title="Open to opportunities" /></div>
          <div className="profile-card-body"><span className="micro-label">Currently</span><p>Building full-stack apps, sharpening DSA, and exploring AI.</p><div className="mini-stack"><span>React</span><span>Next.js</span><span>Node.js</span><span>MongoDB</span></div></div>
        </aside>
        <div className="hero-rail" aria-hidden="true"><span>SCROLL TO DISCOVER</span><i /></div>
      </section>

      <section className="proof-strip" aria-label="Technology stack"><div className="proof-track">{[0, 1].map((sequence) => <div className="proof-sequence" aria-hidden={sequence === 1} key={sequence}>{marqueeTech.map((tech) => <span key={`${sequence}-${tech}`}>{tech}<i>·</i></span>)}</div>)}</div></section>

      <section className="work-section shell" id="work">
        <div className="section-heading"><div><span className="section-kicker">Selected work / 2026</span><h2>Projects with a <span className="accent-word">purpose.</span></h2></div><p>Chosen to show product range—from secure application flows to responsive, user-facing experiences.</p></div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card accent-${project.accent}`} key={project.title}>
              <div className="project-topline"><span>{project.number}</span><span>{project.kicker}</span></div>
              <div className="project-visual"><div className="window-bar" aria-hidden="true"><i /><i /><i /><span>{project.title}</span></div><img className="project-screenshot" src={project.image} width="1264" height="712" loading="lazy" decoding="async" alt={project.imageAlt} /></div>
              <div className="project-content"><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links"><a href={project.repo} target="_blank" rel="noreferrer">View source <span>↗</span></a>{project.live ? <a href={project.live} target="_blank" rel="noreferrer">Live product <span>↗</span></a> : null}</div></div>
            </article>
          ))}
        </div>
        <a className="all-projects" href="https://github.com/Jagrat567?tab=repositories" target="_blank" rel="noreferrer">Browse all public repositories <span>↗</span></a>
      </section>

      <section className="skills-section" id="skills"><div className="shell"><div className="section-heading light-heading"><div><span className="section-kicker">Capabilities / toolbox</span><h2>From interface to <span className="accent-word">API.</span></h2></div><p>A growing full-stack toolkit grounded in JavaScript, product thinking, and consistent hands-on building.</p></div><div className="skills-grid">{skills.map((skill) => <article className="skill-card" key={skill.title}><span className="skill-index">{skill.index}</span><h3>{skill.title}</h3><ul>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></div></section>

      <section className="about-section shell" id="about"><div className="about-label"><span>ABOUT</span><i /></div><div className="about-copy"><h2>I care about the space between <em>“it works”</em> and <em className="accent-word">“people want to use it.”</em></h2><div className="about-columns"><p>I&apos;m a computer science student and full-stack developer based in Gurgaon. I learn by shipping—building interfaces, connecting APIs, handling application state, and taking features all the way to deployment.</p><p>I&apos;m interested in startup teams and engineering environments where curiosity, ownership, and fast feedback matter. Right now, I&apos;m deepening my Next.js skills, practicing DSA, and exploring practical AI integrations.</p></div><div className="about-stats"><div><strong>03</strong><span>Selected builds</span></div><div><strong>Full-stack</strong><span>Primary focus</span></div><div><strong>Open</strong><span>To opportunities</span></div></div></div></section>

      <section className="links-section shell" id="links">
        <div className="section-heading"><div><span className="section-kicker">Links / around the web</span><h2>Find me <span className="accent-word">online.</span></h2></div><p>More code, ongoing learning, and the easiest places to start a conversation.</p></div>
        <div className="social-links-grid">{socialLinks.map(({ icon: Icon, ...link }) => <a className="social-link-card" href={link.href} target="_blank" rel="noreferrer" key={link.name}><span className="social-number">{link.number}</span><Icon className="social-icon" aria-hidden="true" /><div><h3>{link.name}</h3><strong>{link.handle}</strong><p>{link.description}</p></div><i aria-hidden="true">↗</i></a>)}</div>
      </section>

      <section className="off-clock-section">
        <div className="shell"><div className="off-clock-heading"><span className="section-kicker">Off the clock / beyond code</span><h2>What keeps me <span className="accent-word">curious.</span></h2><p>The interests that help me recharge, find perspective, and return to the screen with better ideas.</p></div><div className="hobby-grid">{hobbies.map(({ icon: Icon, ...hobby }) => <article className="hobby-card" key={hobby.title}><span>{hobby.number}</span><Icon className="hobby-icon" aria-hidden="true" /><h3>{hobby.title}</h3><p>{hobby.description}</p></article>)}</div></div>
      </section>

      <section className="contact-section"><div className="contact-orb orb-one" aria-hidden="true" /><div className="contact-orb orb-two" aria-hidden="true" /><div className="shell contact-inner"><span className="section-kicker">Have a role, idea, or build in mind?</span><h2>Let&apos;s make something<br /><span className="accent-word">useful</span> together.</h2><a className="contact-email" href="mailto:jagratbisht60@gmail.com">jagratbisht60@gmail.com <span>↗</span></a><div className="social-row"><a href="https://github.com/Jagrat567" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/jagrat-bisht-253772416/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://x.com/jai_dev5" target="_blank" rel="noreferrer">X / Twitter</a></div></div></section>

      <footer><div className="shell footer-inner"><p>© 2026 Jagrat Bisht</p><p>Designed with intention. Built for the web.</p><a href="#top">Back to top ↑</a></div></footer>
    </main>
  );
}
