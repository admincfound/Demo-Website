"use client";
import Reveal from "./Reveal";
import type { ReactNode } from "react";

const wa = "https://wa.me/918270071710?text=" + encodeURIComponent("Hello BIOFIX Healthcare, I would like to know more about your services and book an appointment.");

type Props = {
  eyebrow?: string;
  title: ReactNode;
  text: string;
  image: string;
  alt: string;
  serviceSlug?: string;
};

export default function PageCTA({ eyebrow = "READY FOR THE NEXT STEP?", title, text, image, alt, serviceSlug }: Props) {
  const appointmentHref = serviceSlug ? `/appointment?service=${encodeURIComponent(serviceSlug)}` : "/appointment";
  return (
    <section className="page-cta">
      <Reveal direction="left" className="page-cta-copy">
        <div className="eyebrow" style={{ color: "#d0ead9" }}>{eyebrow}</div>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="cta-actions">
          <a className="primary light-btn" href={appointmentHref}>Book an Appointment →</a>
          <a className="secondary white" href={wa} target="_blank" rel="noreferrer">WhatsApp BIOFIX ↗</a>
        </div>
      </Reveal>
      <Reveal direction="right" className="page-cta-image">
        <img src={image} alt={alt} loading="lazy" />
      </Reveal>
    </section>
  );
}
