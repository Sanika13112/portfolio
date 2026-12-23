import React, { useEffect, useRef, useState } from 'react';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function Boot() {
  const [n, setN] = useState(still() ? 100 : 0);
  const [gone, setGone] = useState(still());
  useEffect(() => {
    if (gone) return;
    const t = setInterval(() => setN(v => Math.min(100, v + 4)), 40);
    return () => clearInterval(t);
  }, [gone]);
  useEffect(() => { if (n === 100) { const t = setTimeout(() => setGone(true), 350); return () => clearTimeout(t); } }, [n]);
  if (gone) return null;
  return <div className="boot" onClick={() => setGone(true)}><b>{n}%</b><p>Training the network to introduce Sanika</p><i style={{ width: `${n}%` }} /></div>;
}

export function NeuralNet() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d'), m = { x: -999, y: -999 };
    let w, h, dots, raf;
    const size = () => {
      w = c.width = c.offsetWidth; h = c.height = c.offsetHeight;
      dots = Array.from({ length: Math.min(90, Math.floor(w / 14)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: Math.random() - .5, vy: Math.random() - .5 }));
    };
    const line = (a, b, d, max) => { x.strokeStyle = `rgba(167,139,250,${(1 - d / max) * .5})`; x.beginPath(); x.moveTo(a.x, a.y); x.lineTo(b.x, b.y); x.stroke(); };
    const draw = () => {
      x.clearRect(0, 0, w, h);
      dots.forEach((p, i) => {
        p.x += p.vx * .5; p.y += p.vy * .5;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        x.fillStyle = '#c7a7ff'; x.fillRect(p.x - 1, p.y - 1, 2.5, 2.5);
        for (let j = i + 1; j < dots.length; j++) { const d = Math.hypot(p.x - dots[j].x, p.y - dots[j].y); if (d < 100) line(p, dots[j], d, 100); }
        const d = Math.hypot(p.x - m.x, p.y - m.y); if (d < 180) line(p, m, d, 180);
      });
      if (!still()) raf = requestAnimationFrame(draw);
    };
    const move = e => { const r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; };
    const resize = () => { cancelAnimationFrame(raf); size(); draw(); };
    resize();
    window.addEventListener('pointermove', move); window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={ref} className="neural" aria-hidden="true" />;
}

const roles = ['I build AI tools.', 'I shrink models for edge devices.', 'I protect user data.', 'I teach robots to guide people.'];
export function Typer() {
  const [s, set] = useState({ r: 0, n: 0, back: false });
  useEffect(() => {
    const full = roles[s.r].length;
    const t = setTimeout(() => set(p => {
      if (!p.back) return p.n < full ? { ...p, n: p.n + 1 } : { ...p, back: true };
      return p.n > 0 ? { ...p, n: p.n - 1 } : { r: (p.r + 1) % roles.length, n: 0, back: false };
    }), !s.back && s.n === full ? 1500 : s.back ? 30 : 65);
    return () => clearTimeout(t);
  }, [s]);
  return <>{roles[s.r].slice(0, s.n)}<span className="hero-cursor">_</span></>;
}

const answers = {
  'Why hire you?': 'I turn ideas into working projects: privacy monitoring, edge AI, multilingual chatbots and a navigation robot.',
  'Best achievement?': 'Rank 12 of 150 teams at MIT India Hackathon 2026, selected for the Grand Finale in Delhi.',
  'What do you know?': 'Python, Java, C++, SQL, machine learning, NLP, FastAPI, Spring Boot, Docker and AWS.',
  'How to reach you?': 'Email sanikadmane1311@gmail.com. I reply to opportunities and collaborations.'
};
export function AskLab() {
  const [q, setQ] = useState('Why hire you?');
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(0);
    const t = setInterval(() => setN(v => Math.min(v + 2, answers[q].length)), 25);
    return () => clearInterval(t);
  }, [q]);
  return <section className="asklab" aria-label="Ask Sanika">
    <h2>Ask me anything</h2>
    <div className="ask-buttons">{Object.keys(answers).map(k => <button key={k} className={k === q ? 'on' : ''} onClick={() => setQ(k)}>{k}</button>)}</div>
    <p className="ask-answer" aria-live="polite">{answers[q].slice(0, n)}<span className="hero-cursor">_</span></p>
  </section>;
}

export function Marquee() {
  const words = ['Machine Learning', 'NLP', 'Edge AI', 'FastAPI', 'Java', 'ESP32', 'Python', 'Privacy Engineering'];
  return <div className="marquee" aria-hidden="true"><div>{[...words, ...words].map((w, i) => <span key={i}>{w} ✦</span>)}</div></div>;
}

export function useSpotlight() {
  useEffect(() => {
    const move = e => {
      const card = e.target.closest?.('.project-card, .achievement-card');
      if (card) { const r = card.getBoundingClientRect(); card.style.setProperty('--mx', `${e.clientX - r.left}px`); card.style.setProperty('--my', `${e.clientY - r.top}px`); }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty('--read', max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener('pointermove', move); window.addEventListener('scroll', move, { passive: true });
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('scroll', move); };
  }, []);
}

const rules = [
  [/[\w.+-]+@[\w-]+\.[\w.]+/g, 'EMAIL'],
  [/\b[A-Z]{5}\d{4}[A-Z]\b/g, 'PAN'],
  [/\b\d{4}[ -]?\d{4}[ -]?\d{4}\b/g, 'AADHAAR'],
  [/(?:\+91[ -]?)?\b[6-9]\d{9}\b/g, 'PHONE']
];
export function MaskDemo() {
  const [text, setText] = useState('User Asha (asha@example.com) paid from phone 9876543210, PAN ABCDE1234F.');
  let found = 0;
  const masked = rules.reduce((t, [re, label]) => t.replace(re, () => { found++; return `[${label} HIDDEN]`; }), text);
  return <section className="asklab" aria-label="Data masking demo">
    <h2>Try hiding personal data</h2>
    <p>I built PII detection and masking in Nigrani.AI. This is a small browser demo of the idea, not the real engine. Use made-up details.</p>
    <textarea value={text} onChange={e => setText(e.target.value)} aria-label="Sample log text" rows="3" />
    <p className="ask-answer" aria-live="polite">{masked}</p>
    <b className="found">{found} sensitive item{found === 1 ? '' : 's'} hidden</b>
  </section>;
}

function Popup({ label, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => { if (!ref.current.open) ref.current.showModal(); }, []);
  return <dialog ref={ref} className="popup" aria-label={label} onClose={onClose} onClick={e => e.target === ref.current && ref.current.close()}>
    <div><button className="popup-close" onClick={() => ref.current.close()}>Close</button>{children}</div>
  </dialog>;
}

export function Explore({ project }) {
  const [open, setOpen] = useState(false);
  return <>
    <button className="pill" onClick={() => setOpen(true)}>Explore project</button>
    {open && <Popup label={project.name} onClose={() => setOpen(false)}>
      <h3>{project.name}</h3><p>{project.type}</p><p>{project.description}</p>
      {project.more?.map(([h, t]) => <div key={h}><h4>{h}</h4>{Array.isArray(t) ? <Flow steps={t} /> : <p>{t}</p>}</div>)}
      <ul>{project.highlights.map(h => <li key={h}>{h}</li>)}</ul>
      {project.name === 'BlinkCompile' && <><Photo file="adcet.jpg" title="BlinkCompile team at ADCET Hackathon" /></>}{project.name === 'ROBONAV' && <Photo file="robonav-prototype.jpg" title="ROBONAV robot prototype" />}
      <p>Built with {project.stack.join(', ')}.</p>
      <a className="pill" href={project.link} target="_blank" rel="noreferrer">{project.link.endsWith('Sanika13112') ? 'GitHub profile' : 'GitHub code'}</a>{' '}
      {project.demo && <a className="pill" href={project.demo} target="_blank" rel="noreferrer">Live demo</a>}
    </Popup>}
  </>;
}

export function Photo({ file, title }) {
  const files = [].concat(file);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    let alive = true;
    const i = new Image();
    i.onload = () => alive && setReady(true);
    i.onerror = () => alive && setReady(false);
    i.src = `./achievements/${files[0]}`;
    return () => { alive = false; };
  }, [files[0]]);
  return <>
    <button className={ready ? 'pill' : 'pill photo-pending'} onClick={() => setOpen(true)}>{ready ? (files.length > 1 ? 'View photos' : 'View photo') : 'Photo coming soon'}</button>
    {open && <Popup label={title} onClose={() => setOpen(false)}><h3>{title}</h3>{ready ? files.map((f, i) => <img key={f} src={`./achievements/${f}`} alt={`${title}, photo ${i + 1}`} />) : <p className="photo-placeholder">The event photo will be added here. The Avishkar photo can be uploaded and connected to this section.</p>}</Popup>}
  </>;
}

const gh = 'https://github.com/Sanika13112';
const work = {
  'AI Syntelligence': [['Biometric Attendance System', 'ESP32 fingerprint attendance that works offline and syncs later, with a PHP and MySQL dashboard.']],
  'Alfido Tech': [
    ['Iris Classification', 'Decision tree app that identifies the iris species.', `${gh}/iris-classification`],
    ['Animal Classification', 'CNN app that recognises 15 animal classes.', `${gh}/Animal-classification`],
    ['Titanic Survival Prediction', 'Machine learning model that predicts passenger survival.']
  ],
  'Unified Mentor': [['House Price Prediction', 'Streamlit app that estimates a house price from six details.', `${gh}/House-price-prediction`]]
};
export function Work({ company }) {
  const [open, setOpen] = useState(false);
  return <>
    <button className="pill" onClick={() => setOpen(true)}>View my work</button>
    {open && <Popup label={company} onClose={() => setOpen(false)}>
      <h3>{company}</h3>
      {work[company].map(([name, text, link]) => <div key={name}><h4>{name}</h4><p>{text}</p>{name.startsWith('Biometric') && <Flow steps={['AS608 fingerprint sensor', 'ESP32 (SD card storage when offline)', 'PHP server and MySQL database', 'Web dashboard']} />}{link && <a className="pill" href={link} target="_blank" rel="noreferrer">GitHub code</a>}</div>)}
    </Popup>}
  </>;
}

export function Flow({ steps }) {
  return <ol className="flow">{steps.map(s => <li key={s}>{s}</li>)}</ol>;
}

export function ThemeToggle() {
  const [day, setDay] = useState(() => { try { return localStorage.getItem('theme') === 'day'; } catch { return false; } });
  useEffect(() => { document.documentElement.classList.toggle('day', day); try { localStorage.setItem('theme', day ? 'day' : 'night'); } catch {} }, [day]);
  return <button className="theme-toggle" onClick={() => setDay(!day)}>{day ? '☾ Night' : '☀ Day'}</button>;
}
