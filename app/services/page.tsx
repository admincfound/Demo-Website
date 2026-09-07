import Reveal from "../components/Reveal";
import Shell from "../components/Shell";
import PageCTA from "../components/PageCTA";
import { serviceDetails } from "../lib/content";

export default function Services() {
  return <Shell>
    <section className="hero" style={{ minHeight: "460px" }}>
      <Reveal className="hero-copy"><div className="eyebrow">02 — OUR SERVICES</div><h1>Our Services<br/><em>Personalized Solutions</em></h1><p className="hero-text">Integrated mobility and rehabilitation services, with each pathway shaped around the individual.</p></Reveal>
      <Reveal direction="right" className="hero-visual"><div className="orb orb1"/><div className="orb orb2"/><div className="hero-photo"><img src="https://images.unsplash.com/photo-1773207092824-bcd255a384a4?auto=format&fit=crop&fm=jpg&q=85&w=1800" alt="Prosthetic mobility support"/></div></Reveal>
    </section>
    <section className="section"><div className="section-label">EXPLORE BIOFIX</div><div className="section-head"><h2>Services designed around <em>movement.</em></h2><p>Choose a service to see what BIOFIX can support and then move directly to a consultation when you are ready.</p></div><div className="service-grid">
      {serviceDetails.map((item, i) => <Reveal key={item.slug} delay={i * 80}><article className="service-card"><span className="service-no">0{i + 1}</span><h3>{item.title}</h3><p>{item.short}</p><ul>{item.bullets.slice(0,3).map(x => <li key={x}>{x}</li>)}</ul><a className="action-link" href={`/services/${item.slug}`}>View service details →</a></article></Reveal>)}
    </div></section>
    <PageCTA title={<>Need help choosing the <em>right service?</em></>} text="You do not need to know the exact treatment before contacting us. Tell BIOFIX what you are experiencing and the team can guide you." image="https://images.unsplash.com/photo-1754941622136-6664a3f50b2e?auto=format&fit=crop&fm=jpg&q=85&w=1800" alt="Physiotherapy assessment"/>
  </Shell>;
}
