"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import Shell from "./Shell";
import PageCTA from "./PageCTA";
import type { GalleryAlbum } from "../lib/gallery";

export default function GalleryAlbumClient({album}:{album:GalleryAlbum}){
 const [active,setActive]=useState<number|null>(null);
 const current=active===null?null:album.images[active];
 const prev=()=>setActive(i=>i===null?0:(i-1+album.images.length)%album.images.length);
 const next=()=>setActive(i=>i===null?0:(i+1)%album.images.length);
 return <Shell>
  <section className="detail-hero gallery-detail-hero">
   <Reveal className="hero-copy"><div className="eyebrow">{album.eyebrow}</div><h1>{album.title}<br/><em>Gallery.</em></h1><p className="hero-text">{album.text} Explore all {album.images.length} photos below.</p><div className="hero-actions"><a className="secondary" href="/gallery">← Back to Gallery</a></div></Reveal>
   <Reveal direction="right" className="hero-visual"><div className="hero-photo"><img src={album.cover} alt={album.title}/></div></Reveal>
  </section>
  <section className="section gallery-detail-section">
   <div className="section-head"><div><div className="section-label">{album.images.length} PHOTOS</div><h2>Explore the <em>collection.</em></h2></div><p>Click any photo to view it large. Use the arrows to move through the collection.</p></div>
   <div className="detail-gallery-grid">{album.images.map((image,i)=><Reveal key={image.title+i} delay={i*70} className="detail-gallery-item"><button onClick={()=>setActive(i)} aria-label={`View ${image.title}`}><img src={image.src} alt={image.alt}/><span>{String(i+1).padStart(2,"0")}</span><strong>{image.title}</strong></button></Reveal>)}</div>
  </section>
  <PageCTA title={<>Have a question about <em>BIOFIX?</em></>} text="For appointments, service information or more details about our care, contact the BIOFIX team directly." image={album.cover} alt={album.title}/>
  {current && active!==null && <div className="lightbox gallery-lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={()=>setActive(null)}>
    <button className="lightbox-close" onClick={()=>setActive(null)} aria-label="Close image">×</button>
    <button className="lightbox-nav lightbox-prev" onClick={e=>{e.stopPropagation();prev()}} aria-label="Previous image">‹</button>
    <img src={current.src} alt={current.alt} onClick={e=>e.stopPropagation()}/>
    <button className="lightbox-nav lightbox-next" onClick={e=>{e.stopPropagation();next()}} aria-label="Next image">›</button>
    <div className="lightbox-caption">{album.title} · {active+1} / {album.images.length} · {current.title}</div>
  </div>}
 </Shell>;
}
