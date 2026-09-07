import Reveal from "../components/Reveal";
import Shell from "../components/Shell";
import PageCTA from "../components/PageCTA";
import { resourceDetails } from "../lib/content";

export default function Resources(){return <Shell>
<section className="hero" style={{minHeight:"460px"}}><Reveal className="hero-copy"><div className="eyebrow">04 — PATIENT RESOURCES</div><h1>Learn & Move<br/><em>Recover Better</em></h1><p className="hero-text">Simple educational resources to help patients and families understand rehabilitation and mobility support.</p></Reveal><Reveal direction="right" className="hero-visual"><div className="orb orb1"/><div className="orb orb2"/><div className="hero-photo"><img src="https://images.unsplash.com/photo-1709880754472-be89c13abc52?auto=format&fit=crop&fm=jpg&q=85&w=1800" alt="Paediatric physiotherapy"/></div></Reveal></section>
<section className="section"><div className="section-label">PATIENT EDUCATION</div><div className="section-head"><h2>Knowledge that supports <em>care.</em></h2><p>Choose a topic to read a focused overview. For personal advice, speak directly with the BIOFIX team.</p></div><div className="resource-grid">{resourceDetails.map((r,i)=><Reveal key={r.slug} delay={i*90}><article className="resource"><div className="resource-img"><img src={r.image} alt={r.title}/></div><div className="resource-body"><span>{r.category}</span><h3>{r.title}</h3><p>{r.text}</p><a className="action-link" href={`/resources/${r.slug}`}>Read resource →</a></div></article></Reveal>)}</div></section>
<PageCTA title={<>Questions after reading? <em>Talk to us.</em></>} text="Educational information is a starting point. BIOFIX can help you understand what should happen next for your individual needs." image="https://images.unsplash.com/photo-1709880754472-be89c13abc52?auto=format&fit=crop&fm=jpg&q=85&w=1800" alt="Paediatric support"/>
</Shell>}
