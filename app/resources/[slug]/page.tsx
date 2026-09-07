import { notFound } from "next/navigation";
import Reveal from "../../components/Reveal";
import Shell from "../../components/Shell";
import PageCTA from "../../components/PageCTA";
import { resourceDetails } from "../../lib/content";

export function generateStaticParams(){ return resourceDetails.map(item => ({ slug: item.slug })); }

export default async function ResourceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = resourceDetails.find(x => x.slug === slug);
  if (!item) notFound();
  return <Shell>
    <section className="hero detail-hero"><Reveal className="hero-copy"><div className="eyebrow">PATIENT RESOURCE • {item.category.toUpperCase()}</div><h1>{item.title}<br/><em>Learn. Move. Recover.</em></h1><p className="hero-text">{item.text}</p><div className="hero-actions"><a className="primary" href="/appointment">Ask BIOFIX →</a><a className="secondary" href="/resources">All Resources</a></div></Reveal><Reveal direction="right" className="hero-visual"><div className="orb orb1"/><div className="hero-photo"><img src={item.image} alt={item.title}/></div></Reveal></section>
    <section className="section detail-section"><div className="article-layout"><Reveal direction="left"><article className="article-card"><div className="section-label">PATIENT EDUCATION</div><h2>Understanding the <em>basics.</em></h2><p>{item.text}</p><p>Education can help patients and families ask better questions and understand why an individualized assessment matters. Information on this page is general education and does not replace professional clinical assessment or diagnosis.</p><a className="action-link" href="/appointment">Talk to BIOFIX →</a></article></Reveal><Reveal direction="right"><img className="article-image" src={item.image} alt={item.title}/></Reveal></div></section>
    <PageCTA title={<>Have questions about this <em>topic?</em></>} text="Bring your questions to BIOFIX and the team can help you understand the next appropriate step." image={item.image} alt={item.title}/>
  </Shell>;
}
