"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { UserPlus, QrCode, Zap, type LucideIcon } from "lucide-react";

/* ─────────────────────────────────────────────
   Step data
───────────────────────────────────────────── */

interface Step {
  num: string;
  tag: string;
  title: string;
  icon: LucideIcon;
  body: string;
  delay: string;
  active: boolean;
}

const STEPS: Step[] = [
  {
    num: "01",
    tag: "5 minutes",
    title: "Créez votre compte",
    icon: UserPlus,
    body: "Inscription en 2 minutes. Renseignez votre activité et recevez votre QR code personnalisé immédiatement.",
    delay: "0s",
    active: false,
  },
  {
    num: "02",
    tag: "Gratuit",
    title: "Affichez votre QR code",
    icon: QrCode,
    body: "Imprimez votre QR ou affichez-le sur écran. Vos clients scannent avec n'importe quel smartphone — sans app.",
    delay: "0.15s",
    active: true, // middle step — gold badge glow
  },
  {
    num: "03",
    tag: "7 jours",
    title: "Encaissez instantanément",
    icon: Zap,
    body: "Le paiement est confirmé en moins d'une seconde. Reçu automatique envoyé par SMS au client.",
    delay: "0.3s",
    active: false,
  },
];

/* ─────────────────────────────────────────────
   Component
───────────────────────────────────────────── */

export default function HowItWorks() {
  const headerRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  // Header reveal — threshold 0.15
  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.15 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Steps + connector reveal — threshold 0.1
  useEffect(() => {
    const el = stepsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.querySelectorAll<HTMLElement>(".hiw-step").forEach((s) =>
            s.classList.add("visible"),
          );
          el.querySelector(".hiw-connector")?.classList.add("visible");
          obs.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="comment" className="hiw-section">
      {/* Grid texture background */}
      <div className="hiw-grid-bg" aria-hidden="true" />

      {/* ── Section header ── */}
      <div className="hiw-header">
        <div ref={headerRef} className="hiw-header-inner">
          <p className="hiw-eyebrow">Processus</p>
          <h2 className="hiw-heading">Trois étapes. C&apos;est tout.</h2>
          <p className="hiw-subtext">
            De l&apos;inscription à votre premier encaissement
            en moins de 10 minutes.
          </p>
        </div>
      </div>

      {/* ── Three steps ── */}
      <div ref={stepsRef} className="hiw-steps">
        {/* Connector line between badges */}
        <div className="hiw-connector" aria-hidden="true" />

        {STEPS.map(({ num, tag, title, icon: Icon, body, delay, active }) => (
          <div
            key={num}
            className="hiw-step"
            style={{ "--step-delay": delay } as CSSProperties}
          >
            {/* Numbered badge */}
            <div className={`hiw-badge${active ? " active" : ""}`}>
              <span className="hiw-step-num">{num}</span>
            </div>

            {/* Lucide icon */}
            <div className="hiw-icon">
              <Icon
                size={28}
                color="var(--color-gold)"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>

            {/* Meta tag */}
            <p className="hiw-step-tag">{tag}</p>

            {/* Title */}
            <h3 className="hiw-step-title">{title}</h3>

            {/* Body */}
            <p className="hiw-step-body">{body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
