import Reveal from "../components/Reveal";
import Shell from "../components/Shell";
import PageCTA from "../components/PageCTA";
import { conditionDetails } from "../lib/content";

export default function Conditions(){return <Shell>
<section className="hero" style={{minHeight:"460px"}}><Reveal className="hero-copy"><div className="eyebrow">03 — CONDITIONS</div><h1>Conditions We Help<br/><em>Support for Every Step</em></h1><p className="hero-text">Explore common patient needs and learn what a personalized rehabilitation pathway may involve.</p></Reveal><Reveal direction="right" className="hero-visual"><div className="orb orb1"/><div className="orb orb2"/><div className="hero-photo"><img src="https://images.unsplash.com/photo-1685657814797-83706c4e5279?auto=format&fit=crop&fm=jpg&q=85&w=1800" alt="Rehabilitation support"/></div></Reveal></section>
<section className="section"><div className="section-label">EXPLORE PATIENT NEEDS</div><div className="section-head"><h2>Support for different <em>needs.</em></h2><p>Open a condition to understand the kind of movement, function and rehabilitation support BIOFIX may provide.</p></div><div className="condition-grid">{conditionDetails.map((item,i)=><Reveal key={item.slug} delay={i*70}><article className="condition"><span className="condition-code">{item.code}</span><h3>{item.title}</h3><p>{item.text}</p><a className="action-link" href={`/conditions/${item.slug}`}>View support details →</a></article></Reveal>)}</div></section>
<PageCTA title={<>Not sure where to <em>start?</em></>} text="You can contact BIOFIX even if you are unsure which service or pathway is right. We can help you understand the next step." image="https://images.unsplash.com/photo-1657194000212-94cfbc8e635c?auto=format&fit=crop&fm=jpg&q=85&w=1800" alt="Patient support"/>
</Shell>}
