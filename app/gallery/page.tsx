import Reveal from "../components/Reveal";
import Shell from "../components/Shell";
import PageCTA from "../components/PageCTA";
import { IMG } from "../lib/content";
import { serviceGallery, companyGallery } from "../lib/gallery";

function AlbumCard({album, delay}:{album:any;delay:number}){
  return <Reveal delay={delay} className="album-card">
    <a href={`/gallery/${album.slug}`} className="album-cover" aria-label={`Enter ${album.title} gallery`}>
      <img src={album.cover} alt={album.title}/>
      <div className="album-overlay"><span>{album.images.length} PHOTOS</span><strong>Enter gallery <b>→</b></strong></div>
    </a>
    <div className="album-card-body"><div className="section-label">{album.eyebrow}</div><h3>{album.title}</h3><p>{album.text}</p><a className="action-link" href={`/gallery/${album.slug}`}>View all photos →</a></div>
  </Reveal>
}

export default function Gallery(){
 return <Shell>
  <section className="hero gallery-hero" style={{minHeight:"460px"}}>
   <Reveal className="hero-copy"><div className="eyebrow">05 — BIOFIX GALLERY</div><h1>See the work.<br/><em>Meet the people.</em></h1><p className="hero-text">Enter each collection to explore the full story. Service galleries show care in action; company galleries capture the people and moments behind BIOFIX.</p></Reveal>
   <Reveal direction="right" className="hero-visual"><div className="orb orb1"/><div className="orb orb2"/><div className="hero-photo"><img src={IMG.team} alt="BIOFIX healthcare team"/></div></Reveal>
  </section>
  <section className="section gallery-albums-section">
   <div className="section-label">SERVICE GALLERY</div><div className="section-head"><h2>Care in <em>action.</em></h2><p>Select a service to enter its dedicated gallery and view every photo in detail.</p></div>
   <div className="album-grid album-grid-new">{serviceGallery.map((a,i)=><AlbumCard key={a.slug} album={a} delay={i*60}/>)}</div>
  </section>
  <section className="section company-gallery-section">
   <div className="section-head"><div><div className="section-label">COMPANY GALLERY</div><h2>Beyond the clinic.<br/><em>Life at BIOFIX.</em></h2></div><p>Company events, team celebrations, meetings, milestones and shared experiences live in their own collections. Click a collection to enter and view all photos.</p></div>
   <div className="album-grid album-grid-new">{companyGallery.map((a,i)=><AlbumCard key={a.slug} album={a} delay={i*60}/>)}</div>
   <div className="gallery-note">The gallery is structured as separate collections so an upcoming BIOFIX admin panel can add, remove and organize photos without changing the public-page layout.</div>
  </section>
  <PageCTA title={<>Show the real <em>BIOFIX story.</em></>} text="Original treatment, team, event and celebration photography can be added to each collection as the company builds its digital gallery." image={IMG.team} alt="BIOFIX team"/>
 </Shell>
}
