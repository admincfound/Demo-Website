import Shell from "../components/Shell";
import Reveal from "../components/Reveal";
import PageCTA from "../components/PageCTA";

export default function Contact(){
  return <Shell>
    <section className="section contact">
      <Reveal direction="left"><div>
        <div className="section-label">07 — CONTACT BIOFIX</div>
        <h2>Let’s talk about<br/><em>your next step.</em></h2>
        <p style={{fontSize:13,lineHeight:1.8,color:"var(--muted)"}}>For appointments and enquiries, contact the BIOFIX team directly.</p>
        <div className="contact-lines">
          <a href="tel:+918270071710"><small>CALL</small><strong>+91 82700 71710</strong></a>
          <a href="tel:+918270081810"><small>CALL</small><strong>+91 82700 81810</strong></a>
          <a href="mailto:biofixhealthcare@gmail.com"><small>EMAIL</small><strong>biofixhealthcare@gmail.com</strong></a>
          <div><small>VISIT</small><strong>Main Road, Manali Junction,<br/>Thuckalay, Kanyakumari District,<br/>Tamil Nadu – 629175</strong></div>
        </div>
      </div></Reveal>
      <Reveal direction="right"><div className="map">
        <div className="map-pin"/>
        <div className="map-card"><b>BIOFIX Healthcare</b><span>Manali Junction, Thuckalay</span><a className="action-link" href="https://www.google.com/maps/search/?api=1&query=BIOFIX+Healthcare+Thuckalay" target="_blank" rel="noreferrer">Get directions ↗</a></div>
      </div></Reveal>
    </section>
    <PageCTA title={<>Need an appointment? <em>Start here.</em></>} text="Use the appointment form or message BIOFIX directly on WhatsApp. The team can confirm availability and guide you." image="https://images.unsplash.com/photo-1698795635768-82a97c05c2e3?auto=format&fit=crop&fm=jpg&q=85&w=1800" alt="Physiotherapy assessment"/>
  </Shell>
}
