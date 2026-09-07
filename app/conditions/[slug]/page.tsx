import { notFound } from "next/navigation";
import Reveal from "../../components/Reveal";
import Shell from "../../components/Shell";
import PageCTA from "../../components/PageCTA";
import { conditionDetails } from "../../lib/content";

export function generateStaticParams(){ return conditionDetails.map(item => ({ slug: item.slug })); }

export default async function ConditionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = conditionDetails.find(x => x.slug === slug);
  if (!item) notFound();
  return <Shell>
    <section className="hero detail-hero">
      <Reveal className="hero-copy"><div className="eyebrow">PATIENT NEED • {item.code}</div><h1>{item.title}<br/><em>Support for every step.</em></h1><p className="hero-text">{item.text}</p><div className="hero-actions"><a className="primary" href="/appointment">Discuss Your Needs →</a><a className="secondary" href="/conditions">All Conditions</a></div></Reveal>
      <Reveal direction="right" className="hero-visual"><div className="orb orb1"/><div className="hero-photo"><img src={item.image} alt={item.title}/></div></Reveal>
    </section>
    <section className="section detail-section"><div className="detail-grid"><Reveal direction="left"><div><div className="section-label">PERSONALISED SUPPORT</div><h2>Care starts with understanding the <em>individual.</em></h2><p className="detail-copy">There is no single rehabilitation plan for every patient. Assessment, goals, current function and daily activities help shape the appropriate pathway.</p></div></Reveal><Reveal direction="right"><div className="detail-list"><div><span>01</span><strong>Assessment of current function and goals</strong></div><div><span>02</span><strong>Individualized rehabilitation planning</strong></div><div><span>03</span><strong>Progressive treatment and functional practice</strong></div><div><span>04</span><strong>Follow-up and adjustment when needed</strong></div></div></Reveal></div></section>
    <PageCTA title={<>Talk to BIOFIX about your <em>next step.</em></>} text="If this condition is affecting movement or daily life, contact BIOFIX to discuss the most appropriate way to begin." image={item.image} alt={item.title}/>
  </Shell>;
}
