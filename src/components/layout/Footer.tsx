const PRODUCT_LINKS = [
  { label: "Comment ça marche", href: "#comment" },
  { label: "Fonctionnalités", href: "#features" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Sécurité", href: "#" },
];

const COMPANY_LINKS = [
  { label: "À propos", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Partenaires", href: "#" },
  { label: "Presse", href: "#" },
];

const LEGAL_LINKS = [
  { label: "Mentions légales", href: "#" },
  { label: "Confidentialité", href: "#" },
  { label: "CGU", href: "#" },
];

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--color-bg)",
        borderTop: "1px solid var(--color-border)",
      }}
    >
      <div style={{ padding: "64px clamp(24px, 5vw, 80px) 32px" }}>
        {/* Main 4-column grid */}
        <div className="footer-grid">

          {/* Col 1 — Brand */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  color: "var(--color-gold)",
                  fontSize: 12,
                  lineHeight: 1,
                  userSelect: "none",
                }}
              >
                ✦
              </span>
              <span
                style={{
                  fontFamily: "var(--font-syne), sans-serif",
                  fontWeight: 700,
                  fontSize: 18,
                  color: "var(--color-text-primary)",
                  letterSpacing: "-0.01em",
                }}
              >
                Kora Pay
              </span>
            </div>

            <p
              style={{
                fontFamily: "var(--font-inter), sans-serif",
                fontSize: 14,
                color: "var(--color-text-muted)",
                lineHeight: 1.6,
                marginBottom: 20,
              }}
            >
              Payez. Encaissez. Simplement.
            </p>

            <div className="compliance-badge">
              <span>✦ Conforme COBAC · Zone CEMAC</span>
            </div>
          </div>

          {/* Col 2 — Produit */}
          <div>
            <p className="footer-col-heading">Produit</p>
            <nav
              aria-label="Liens produit"
              style={{ display: "flex", flexDirection: "column", gap: 12 }}
            >
              {PRODUCT_LINKS.map(({ label, href }) => (
                <a key={label} href={href} className="footer-link">
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Col 3 — Entreprise */}
          <div>
            <p className="footer-col-heading">Entreprise</p>
            <nav
              aria-label="Liens entreprise"
              style={{ display: "flex", flexDirection: "column", gap: 12 }}
            >
              {COMPANY_LINKS.map(({ label, href }) => (
                <a key={label} href={href} className="footer-link">
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Col 4 — Contact */}
          <div>
            <p className="footer-col-heading">Contact</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <a
                href="mailto:contact@korapay.ga"
                className="footer-link footer-link-gold"
              >
                contact@korapay.ga
              </a>
              <a
                href="https://wa.me/241000000000"
                className="footer-link footer-link-gold"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp: +241 XX XX XX XX
              </a>
              <span
                style={{
                  fontFamily: "var(--font-inter), sans-serif",
                  fontSize: 14,
                  color: "var(--color-text-muted)",
                }}
              >
                Libreville, Gabon
              </span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <span className="footer-meta">
            © 2026 Kora Pay · Tous droits réservés
          </span>
          <div className="footer-legal">
            {LEGAL_LINKS.map(({ label, href }, i) => (
              <span
                key={label}
                style={{ display: "flex", alignItems: "center" }}
              >
                {i > 0 && <span className="footer-legal-sep">·</span>}
                <a href={href} className="footer-legal-link">
                  {label}
                </a>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
