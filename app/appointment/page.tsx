"use client";
import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Shell from "../components/Shell";
import Reveal from "../components/Reveal";
import PageCTA from "../components/PageCTA";

const serviceOptions = [
  "Prosthetic Solutions",
  "Orthotic Solutions",
  "Physiotherapy",
  "Rehabilitation",
  "Diabetic Footwear",
  "Cosmetic Restoration",
];

const slugToService: Record<string, string> = {
  "prosthetic-solutions": "Prosthetic Solutions",
  "orthotic-solutions": "Orthotic Solutions",
  physiotherapy: "Physiotherapy",
  rehabilitation: "Rehabilitation",
  "diabetic-footwear": "Diabetic Footwear",
  "cosmetic-restoration": "Cosmetic Restoration",
};

export default function Appointment() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get("service") || "";
  const initialService = slugToService[requestedService] || (serviceOptions.includes(requestedService) ? requestedService : "");
  const [selectedService, setSelectedService] = useState(initialService);

  useEffect(() => {
    if (initialService) setSelectedService(initialService);
  }, [initialService]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = `Hello BIOFIX Healthcare, I would like to book an appointment.\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nService: ${f.get("service")}\nPreferred date: ${f.get("date") || "Not specified"}\nMessage: ${f.get("message") || ""}`;
    window.open("https://wa.me/918270071710?text=" + encodeURIComponent(msg), "_blank");
  }

  return <Shell>
    <section className="section" style={{ paddingTop: 90 }}>
      <div className="section-label">06 — APPOINTMENT</div>
      <div className="section-head">
        <Reveal><h2>Book your <em>next step.</em></h2></Reveal>
        <Reveal direction="right"><p>Choose the service you are interested in, share a few details and continue directly to WhatsApp. This is an enquiry form, not a confirmed appointment; the BIOFIX team will confirm availability.</p></Reveal>
      </div>
      <Reveal direction="scale">
        <form onSubmit={submit} className="appointment-form">
          <label>Name<input required name="name" placeholder="Your name" /></label>
          <label>Phone<input required name="phone" placeholder="+91..." /></label>
          <label>Service
            <select name="service" value={selectedService} onChange={(e) => setSelectedService(e.target.value)} required>
              <option value="" disabled>Select a service</option>
              {serviceOptions.map(x => <option key={x} value={x}>{x}</option>)}
            </select>
          </label>
          <label>Preferred date<input type="date" name="date" /></label>
          <label>Message<textarea name="message" rows={5} placeholder="Tell us briefly what you need help with..." /></label>
          <button className="primary" type="submit">Send Appointment Enquiry →</button>
        </form>
      </Reveal>
    </section>
    <PageCTA title={<>Prefer a quick message? <em>Use WhatsApp.</em></>} text="If you would rather speak directly, message BIOFIX on WhatsApp and share what you need help with." image="https://images.unsplash.com/photo-1657194000212-94cfbc8e635c?auto=format&fit=crop&fm=jpg&q=85&w=1800" alt="Mobility rehabilitation" />
  </Shell>;
}
