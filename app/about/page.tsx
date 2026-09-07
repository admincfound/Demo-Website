import Reveal from "../components/Reveal";
import Shell from "../components/Shell";
import PageCTA from "../components/PageCTA";
import { IMG } from "../lib/content";

const cards = [
  ["Patient-centred care", "Understand the individual, their goals and their daily-life needs."],
  ["Functional rehabilitation", "Focus on practical movement, strength and independence."],
  ["Customized solutions", "Select appropriate prosthetic, orthotic and therapy support."],
  ["Patient education", "Make care plans easier to understand and follow."],
];

const team = [
  ["Clinical Rehabilitation", "Physiotherapy, functional training and recovery planning.", IMG.team],
  ["Prosthetics & Orthotics", "Mobility solutions, fitting support and alignment-focused care.", IMG.teamMeeting],
  ["Physiotherapy Team", "Movement, strength, balance and activity-focused rehabilitation.", IMG.physio],
  ["Patient Care Team", "Guidance, appointments and support throughout the care journey.", IMG.rehab],
] as const;

export default function About() {
  return <Shell>
    <section className="hero" style={{ minHeight: "460px" }}>
      <Reveal className="hero-copy"><div className="eyebrow">01 — ABOUT BIOFIX</div><h1>About BIOFIX<br/><em>Care with purpose</em></h1><p className="hero-text">A healthcare approach built around mobility, function and individual goals.</p><div className="hero-actions"><a className="primary" href="/appointment">Book a Consultation →</a><a className="secondary" href="/contact">Contact BIOFIX</a></div></Reveal>
      <Reveal direction="right" className="hero-visual"><div className="orb orb1"/><div className="orb orb2"/><div className="hero-photo"><img src={IMG.team} alt="Healthcare team working together"/></div></Reveal>
    </section>

    <section className="section"><div className="section-label">EXPLORE BIOFIX</div><div className="section-head"><h2>BIOFIX Healthcare</h2><p>BIOFIX combines prosthetic, orthotic, physiotherapy and rehabilitation support with a focus on practical independence.</p></div><div className="service-grid">{cards.map(([title, desc], i) => <Reveal key={title} delay={i * 90}><article className="service-card"><span className="service-no">0{i + 1}</span><h3>{title}</h3><p>{desc}</p><a className="action-link" href="/appointment">Book a consultation →</a></article></Reveal>)}</div></section>

    <section className="section"><div className="section-label">OUR APPROACH</div><div className="about-grid"><Reveal direction="left"><div className="about-photo"><img src={IMG.physio} alt="Physiotherapy assessment"/><div className="photo-tag">Care that supports movement.</div></div></Reveal><Reveal direction="right"><div className="about-copy"><div className="eyebrow">CARE WITH PURPOSE</div><h2>Helping people move forward with <em>confidence.</em></h2><p>Every patient journey is different. BIOFIX focuses on understanding the person, identifying functional goals and providing appropriate support for the next step.</p><div className="ticks"><span>✓ Personalized care planning</span><span>✓ Functional rehabilitation</span><span>✓ Patient education</span><span>✓ Long-term mobility support</span></div></div></Reveal></div></section>

    <section className="section team-section"><div className="section-head"><div><div className="section-label">MEET OUR TEAM</div><h2>People behind the <em>care.</em></h2></div><p>Clinical, technical and patient-support roles work together to make the care journey clearer and more practical.</p></div><div className="team-grid">{team.map(([role, desc, image], i) => <Reveal key={role} delay={i * 90}><article className="team-card"><div className="team-image"><img src={image} alt={role}/></div><div className="team-body"><span>01 / BIOFIX TEAM</span><h3>{role}</h3><p>{desc}</p></div></article></Reveal>)}</div><div className="team-note">These are role-based placeholders for the design stage. Replace them with BIOFIX's actual staff portraits, names and qualifications before launch.</div></section>

    <PageCTA title={<>A clearer path to <em>better mobility.</em></>} text="When you are ready, BIOFIX can help you understand the appropriate service and next step for your needs." image={IMG.teamMeeting} alt="Healthcare team meeting"/>
  </Shell>;
}
