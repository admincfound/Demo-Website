"use client";
import { useState } from "react";
import type { ReactNode } from "react";
const wa="https://wa.me/918270071710?text="+encodeURIComponent("Hello BIOFIX Healthcare, I would like to know more about your services and book an appointment.");
export default function Shell({children}:{children:ReactNode}){
 const [open,setOpen]=useState(false);
 return <>{<header className="site-header">
  <a href="/" className="brand" aria-label="BIOFIX Healthcare home"><img src="/images/biofix-logo.png" alt="BIOFIX Health Care Pvt Ltd"/></a>
  <nav className={"nav "+(open?"open":"")}>{[["About","/about"],["Services","/services"],["Conditions","/conditions"],["Resources","/resources"],["Gallery","/gallery"],["Contact","/contact"]].map(([n,u])=><a key={n} href={u} onClick={()=>setOpen(false)}>{n}</a>)}<a className="nav-cta" href="/appointment">Book an Appointment</a></nav>
  <button className="menu-btn" onClick={()=>setOpen(!open)} aria-label="Menu"><span/><span/><span/></button>
 </header>}
 {children}
 <div className="mobile-bar"><a href="tel:+918270071710">Call</a><a href={wa} target="_blank" rel="noreferrer">WhatsApp</a><a href="/appointment">Appointment</a></div>
 <footer className="footer"><div className="footer-top"><a href="/" className="brand" aria-label="BIOFIX Healthcare home"><img src="/images/biofix-logo.png" alt="BIOFIX Health Care Pvt Ltd"/></a><p className="footer-tag">Advanced Care. Stronger Lives.<br/><em>Reliability in Every Step.</em></p><div className="footer-links"><a href="/about">About</a><a href="/services">Services</a><a href="/resources">Resources</a><a href="/contact">Contact</a></div></div><div className="footer-bottom"><span>© 2026 BIOFIX HEALTH CARE PVT. LTD. All rights reserved.</span><span>Thuckalay • Kanyakumari • Tamil Nadu</span></div></footer>
 </>}
