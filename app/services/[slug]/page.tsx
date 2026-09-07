import { notFound } from "next/navigation";
import Reveal from "../../components/Reveal";
import Shell from "../../components/Shell";
import PageCTA from "../../components/PageCTA";
import { serviceDetails } from "../../lib/content";

export function generateStaticParams(){ return serviceDetails.map(item => ({ slug: item.slug })); }

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = serviceDetails.find(x => x.slug === slug);
  if (!item) notFound();
  return <Shell>
    <section className="hero detail-hero">
      <Reveal className="hero-copy">
        <div className="eyebrow">BIOFIX SERVICE</div>
        <h1>{item.title}<br/><em>Designed around you.</em></h1>
        <p className="hero-text">{item.short}</p>
        <div className="hero-actions"><a className="primary" href={`/appointment?service=${encodeURIComponent(item.slug)}`}>Book a Consultation →</a><a className="secondary" href="/services">All Services</a></div>
      </Reveal>
      <Reveal direction="right" className="hero-visual"><div className="orb orb1"/><div className="hero-photo"><img src={item.image} alt={item.title}/></div></Reveal>
    </section>
    <section className="section detail-section">
      <div className="detail-grid">
        <Reveal direction="left"><div><div className="section-label">WHAT BIOFIX CAN SUPPORT</div><h2>A practical care pathway for <em>better function.</em></h2><p className="detail-copy">BIOFIX approaches each service around the person's goals, comfort and daily-life needs. The right solution depends on individual assessment and clinical requirements.</p></div></Reveal>
        <Reveal direction="right"><div className="detail-list">{item.bullets.map((b,i)=><div key={b}><span>0{i+1}</span><strong>{b}</strong></div>)}</div></Reveal>
      </div>
    </section>
    <PageCTA serviceSlug={item.slug} title={<>Let’s find the right <em>next step.</em></>} text="Tell us what you need help with. Our team can guide you toward the appropriate consultation or care pathway." image={item.image} alt={item.title}/>
  </Shell>;
}
