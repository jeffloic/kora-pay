"use client";

import { useEffect, useState, type CSSProperties } from "react";

/* ─────────────────────────────────────────────
   QR Code SVG — hand-coded, no library
   280×280px, 7px modules, 10px margin
   Corner markers: 50×50 outer (gold border),
   30×30 inner (gold fill), 10px inset
   Center logo: 40×40 white square + "K"
───────────────────────────────────────────── */

const CELL = 7;
const MARGIN = 10;
const GRID = 37; // 37 × 7 + 10×2 = 279 ≈ 280px

function qrModule(row: number, col: number): boolean {
  // Horizontal timing strip at row 6
  if (row === 6) return col % 2 === 0;
  // Vertical timing strip at col 6
  if (col === 6) return row % 2 === 0;
  // Deterministic pseudo-random data fill (~60% density)
  return ((row * 31 + col * 17 + (row ^ col) * 7 + row * col) % 8) > 2;
}

function QRSvg() {
  const modules: React.ReactElement[] = [];

  for (let row = 0; row < GRID; row++) {
    for (let col = 0; col < GRID; col++) {
      // Skip corner finder-pattern areas
      if (col <= 7 && row <= 7) continue; // top-left
      if (col >= 30 && row <= 7) continue; // top-right
      if (col <= 7 && row >= 30) continue; // bottom-left

      // Skip center logo area (adds 1-cell margin around the 40px logo)
      if (col >= 14 && col <= 22 && row >= 14 && row <= 22) continue;

      if (!qrModule(row, col)) continue;

      const x = MARGIN + col * CELL;
      const y = MARGIN + row * CELL;
      modules.push(
        <rect key={`${row}-${col}`} x={x} y={y} width={6} height={6} fill="#F5F5F5" />,
      );
    }
  }

  return (
    <svg
      width="280"
      height="280"
      viewBox="0 0 280 280"
      role="img"
      aria-label="QR code marchand Kora Pay"
    >
      {/* Background */}
      <rect width="280" height="280" fill="#0A0A0A" stroke="#D4A843" strokeWidth="1" />

      {/* Data modules */}
      {modules}

      {/* Corner: top-left — outer border, inner fill */}
      <rect x="10" y="10" width="50" height="50" fill="none" stroke="#D4A843" strokeWidth="2" />
      <rect x="20" y="20" width="30" height="30" fill="#D4A843" />

      {/* Corner: top-right */}
      <rect x="220" y="10" width="50" height="50" fill="none" stroke="#D4A843" strokeWidth="2" />
      <rect x="230" y="20" width="30" height="30" fill="#D4A843" />

      {/* Corner: bottom-left */}
      <rect x="10" y="220" width="50" height="50" fill="none" stroke="#D4A843" strokeWidth="2" />
      <rect x="20" y="230" width="30" height="30" fill="#D4A843" />

      {/* Center logo mark: white square + "K" */}
      <rect x="120" y="120" width="40" height="40" fill="white" />
      <text
        x="140"
        y="147"
        textAnchor="middle"
        style={{
          fontFamily: "var(--font-syne), sans-serif",
          fontWeight: 700,
          fontSize: "22px",
        }}
        fill="#D4A843"
      >
        K
      </text>
    </svg>
  );
}

/* ─────────────────────────────────────────────
   Floating stat card
───────────────────────────────────────────── */

interface StatCardProps {
  value: string;
  label: string;
  floatOffset: number;
  style: CSSProperties;
}

function StatCard({ value, label, floatOffset, style }: StatCardProps) {
  return (
    /* wrapper fades in; inner card floats independently */
    <div className="stat-wrapper" style={style}>
      <div
        className="stat-card"
        style={{ "--float-offset": `${floatOffset}s` } as CSSProperties}
      >
        <div className="stat-value">{value}</div>
        <div className="stat-label">{label}</div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Hero section
───────────────────────────────────────────── */

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // rAF ensures the initial opacity:0 render is committed
    // before the animation class is applied
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section className="hero-section">
      {/* Background layers */}
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-glow-bg" aria-hidden="true" />

      {/* Content row */}
      <div className={`hero-row${mounted ? " mounted" : ""}`}>

        {/* ──────── LEFT — Copy ──────── */}
        <div className="hero-left">

          {/* Eyebrow pill */}
          <div
            className="hero-eyebrow reveal-item"
            style={{ "--reveal-delay": "0.1s" } as CSSProperties}
          >
            <span className="eyebrow-dot" aria-hidden="true" />
            <span className="eyebrow-text">
              Disponible au Gabon&nbsp;·&nbsp;Cameroun&nbsp;·&nbsp;Congo
            </span>
          </div>

          {/* Headline */}
          <h1
            className="hero-headline reveal-item"
            style={{ "--reveal-delay": "0.25s" } as CSSProperties}
          >
            Le paiement QR pour les commerçants
            <br />
            d&apos;Afrique Centrale.
          </h1>

          {/* Subheadline */}
          <p
            className="hero-sub reveal-item"
            style={{ "--reveal-delay": "0.4s" } as CSSProperties}
          >
            Acceptez les paiements en FCFA en quelques secondes.
            <br />
            Sans terminal. Sans frais cachés. Sans complication.
          </p>

          {/* CTA row */}
          <div
            className="hero-ctas reveal-item"
            style={{ "--reveal-delay": "0.55s" } as CSSProperties}
          >
            <a href="#" className="hero-btn-primary">
              Commencer gratuitement
            </a>
            <a href="#" className="hero-btn-secondary">
              Voir la démo →
            </a>
          </div>

          {/* Trust row */}
          <div
            className="hero-trust reveal-item"
            style={{ "--reveal-delay": "0.7s" } as CSSProperties}
          >
            <span className="trust-item">
              Gratuit jusqu&apos;à 100&nbsp;transactions/mois
            </span>
            <span className="trust-sep" aria-hidden="true">·</span>
            <span className="trust-item">Conforme COBAC</span>
            <span className="trust-sep" aria-hidden="true">·</span>
            <span className="trust-item">Chiffrement bout en bout</span>
          </div>
        </div>

        {/* ──────── RIGHT — QR Visual ──────── */}
        <div className="hero-right" aria-hidden="true">
          <div className="hero-qr-region">

            {/* QR code with float animation */}
            <div className="animate-float">
              <QRSvg />
            </div>

            {/* Merchant ID label */}
            <p className="qr-label">KORA-MERCHANT-2847-FCFA</p>

            {/* Floating stat cards — positioned relative to hero-qr-region */}
            <StatCard
              value="2.4M FCFA"
              label="Volume aujourd'hui"
              floatOffset={0.5}
              style={{ position: "absolute", top: "-40px", left: "-80px" }}
            />
            <StatCard
              value="0.8s"
              label="Temps de traitement"
              floatOffset={1}
              style={{ position: "absolute", bottom: "-50px", right: "-60px" }}
            />
            <StatCard
              value="99.97%"
              label="Disponibilité"
              floatOffset={1.5}
              style={{ position: "absolute", top: "-50px", right: "-70px" }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
