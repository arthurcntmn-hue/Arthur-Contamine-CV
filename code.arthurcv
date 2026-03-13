import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Download, Mail, Phone, Linkedin, ExternalLink, Wallet } from "lucide-react";

// ── Fade-in on scroll ──────────────────────────────────────────────────────────
function FadeIn({ children, delay = 0, y = 18 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// ── Thin accent line ───────────────────────────────────────────────────────────
function Rule({ color = "rgba(59,130,246,0.35)" }) {
  return <div style={{ height: 1, background: color, margin: "0" }} />;
}

// ── Section heading ────────────────────────────────────────────────────────────
function SectionHead({ label, mono }) {
  return (
    <div style={{ marginBottom: 40 }}>
      <div style={{
        display: "inline-flex", alignItems: "center", gap: 10,
        borderBottom: "1px solid rgba(59,130,246,0.3)",
        paddingBottom: 8, marginBottom: 0,
      }}>
        <span style={{ fontSize: 10, letterSpacing: "0.18em", color: "#3b82f6", fontFamily: "monospace", fontWeight: 700 }}>{label}</span>
        {mono && <span style={{ fontSize: 10, color: "rgba(255,255,255,0.2)", fontFamily: "monospace" }}>{mono}</span>}
      </div>
    </div>
  );
}

// ── Inline tag ─────────────────────────────────────────────────────────────────
function Tag({ children }) {
  return (
    <span style={{
      display: "inline-block", fontSize: 10, padding: "2px 9px", borderRadius: 4,
      background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.22)",
      color: "rgba(255,255,255,0.55)", fontFamily: "monospace", letterSpacing: "0.04em",
    }}>
      {children}
    </span>
  );
}

// ── Glass card ─────────────────────────────────────────────────────────────────
function Glass({ children, style: s = {} }) {
  return (
    <div style={{
      background: "rgba(255,255,255,0.025)",
      border: "1px solid rgba(59,130,246,0.15)",
      borderRadius: 10,
      padding: "20px 22px",
      position: "relative",
      ...s,
    }}>
      <div style={{ position: "absolute", top: 0, left: 20, right: 20, height: 1, background: "linear-gradient(90deg, transparent, rgba(59,130,246,0.35), transparent)" }} />
      {children}
    </div>
  );
}

// ── Timeline entry ─────────────────────────────────────────────────────────────
function Entry({ period, role, org, loc, bullets, tags, isLast = false, delay = 0 }) {
  return (
    <FadeIn delay={delay}>
      <div style={{ display: "flex", gap: 16, paddingBottom: isLast ? 0 : 28 }}>
        {/* dot + line */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 5, flexShrink: 0 }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#3b82f6", boxShadow: "0 0 8px rgba(59,130,246,0.6)" }} />
          {!isLast && <div style={{ width: 1, flex: 1, background: "rgba(255,255,255,0.06)", marginTop: 5 }} />}
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, fontFamily: "monospace", color: "#3b82f6", letterSpacing: "0.12em", marginBottom: 4, fontWeight: 700 }}>{period}</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.88)", marginBottom: 2, fontFamily: "monospace" }}>{role}</div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.32)", fontFamily: "monospace", marginBottom: 10 }}>{org} · {loc}</div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 4, marginBottom: tags?.length ? 10 : 0 }}>
            {bullets.map((b, i) => (
              <li key={i} style={{ fontSize: 12.5, color: "rgba(255,255,255,0.48)", display: "flex", gap: 8, lineHeight: 1.65, fontFamily: "monospace" }}>
                <span style={{ color: "#3b82f6", flexShrink: 0 }}>›</span>{b}
              </li>
            ))}
          </ul>
          {tags?.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
              {tags.map(t => <Tag key={t}>{t}</Tag>)}
            </div>
          )}
        </div>
      </div>
    </FadeIn>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// HEADER
// ══════════════════════════════════════════════════════════════════════════════
function Header() {
  const [bg, setBg] = useState(false);
  useEffect(() => {
    const h = () => setBg(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        padding: "0 clamp(20px, 5vw, 48px)",
        height: 56,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: bg ? "rgba(0,0,0,0.92)" : "transparent",
        backdropFilter: bg ? "blur(16px)" : "none",
        borderBottom: bg ? "1px solid rgba(255,255,255,0.05)" : "none",
        transition: "all 0.3s",
      }}
    >
      <span style={{ fontFamily: "monospace", fontSize: 11, color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em" }}>
        AC<span style={{ color: "#3b82f6" }}>.</span>
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {/* Connect Wallet — esthétique uniquement */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          style={{
            display: "flex", alignItems: "center", gap: 7,
            padding: "7px 14px", borderRadius: 6,
            background: "transparent",
            border: "1px solid rgba(139,92,246,0.4)",
            color: "#a78bfa", fontSize: 11, fontFamily: "monospace",
            fontWeight: 700, letterSpacing: "0.07em", cursor: "pointer",
            transition: "background 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(139,92,246,0.08)"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        >
          <Wallet size={11} />
          Connect Wallet
        </motion.button>

        <motion.a
          href="/CV_Arthur_Contamine.pdf"
          download
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          style={{
            display: "flex", alignItems: "center", gap: 7,
            padding: "7px 16px", borderRadius: 6,
            background: "transparent",
            border: "1px solid rgba(59,130,246,0.45)",
            color: "#60a5fa", fontSize: 11, fontFamily: "monospace",
            fontWeight: 700, letterSpacing: "0.07em", textDecoration: "none",
            transition: "background 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(59,130,246,0.08)"}
          onMouseLeave={e => e.currentTarget.style.background = "transparent"}
        >
          <Download size={11} />
          Télécharger mon CV (PDF)
        </motion.a>
      </div>
    </motion.header>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// BLOC 1 — DÉMARCHE & PASSION
// ══════════════════════════════════════════════════════════════════════════════
function BlocPassion() {
  const points = [
    {
      label: "Bitcoin",
      body: "Convaincu et maximaliste depuis 2022. Bitcoin n'est pas un actif spéculatif : c'est une rupture monétaire et une infrastructure de marché fondamentale. Rareté programmée, résistance à la censure, neutralité protocolaire — je l'analyse comme macro-économiste, pas comme trader.",
      tags: ["Store of Value", "Monetary Infrastructure", "Hard Money"],
    },
    {
      label: "Activité on-chain",
      body: "Utilisateur actif des marchés de perpétuels décentralisés. J'exécute actuellement des stratégies de farming de points et d'airdrops sur Hyperliquid (écosystème HyperEVM), Variational et Extended — trois Perps DEX aux mécaniques de financement distinctes.",
      tags: ["Hyperliquid", "HyperEVM", "Variational", "Extended", "Points Farming"],
    },
    {
      label: "Stratégie technique",
      body: "Spécialisé dans les approches Delta Neutral sur des paires à faible Open Interest (OI) pour optimiser les taux de financement et minimiser l'exposition directionnelle. Pratique du wash trading stratégique pour la génération de volume et l'optimisation des critères d'éligibilité aux airdrops.",
      tags: ["Delta Neutral", "Low-OI", "Funding Rate Arb", "Volume Optimization"],
    },
    {
      label: "Kryptosphère NEOMA",
      body: "Vice-Président & Head of Investment de l'antenne NEOMA. J'y ai développé en vibe-coding un terminal de tracking on-chain en temps réel permettant de monitorer les flux et positions du portefeuille de l'association directement depuis la blockchain.",
      tags: ["VP & Head of Investment", "Vibe-Coded Terminal", "On-Chain Tracking"],
    },
  ];

  return (
    <section style={{ padding: "clamp(80px, 10vw, 120px) clamp(20px, 5vw, 48px) clamp(64px, 8vw, 96px)", maxWidth: 820, margin: "0 auto" }}>
      {/* Name + title */}
      <FadeIn>
        <div style={{ marginBottom: 6 }}>
          <span style={{ fontFamily: "monospace", fontSize: 10, color: "#3b82f6", letterSpacing: "0.16em" }}>01 / DÉMARCHE & PASSION</span>
        </div>
      </FadeIn>
      <FadeIn delay={0.08}>
        <h1 style={{
          fontSize: "clamp(26px, 5.5vw, 54px)",
          fontWeight: 800,
          letterSpacing: "-0.03em",
          lineHeight: 1.06,
          margin: "10px 0 6px",
          fontFamily: "monospace",
          color: "#fff",
        }}>
          Arthur Contamine
        </h1>
      </FadeIn>
      <FadeIn delay={0.12}>
        <div style={{ fontSize: "clamp(13px, 2.2vw, 18px)", fontFamily: "monospace", color: "#60a5fa", marginBottom: 8, fontWeight: 600, letterSpacing: "0.01em" }}>
          Étudiant en Finance & Passionné Web3
        </div>
      </FadeIn>
      <FadeIn delay={0.16}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 52 }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e", display: "inline-block" }} />
          <span style={{ fontFamily: "monospace", fontSize: 11, color: "rgba(255,255,255,0.3)", letterSpacing: "0.08em" }}>
            Recherche stage 6 mois · Finance / Crypto · Janvier 2027
          </span>
        </div>
      </FadeIn>

      {/* Points */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {points.map((p, i) => (
          <FadeIn key={p.label} delay={0.06 * i}>
            <Glass>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <div style={{ flexShrink: 0, minWidth: 130 }}>
                  <div style={{ fontFamily: "monospace", fontSize: 10, color: "#3b82f6", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}>{p.label}</div>
                </div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <p style={{ fontFamily: "monospace", fontSize: 12.5, color: "rgba(255,255,255,0.5)", lineHeight: 1.78, margin: "0 0 10px" }}>{p.body}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {p.tags.map(t => <Tag key={t}>{t}</Tag>)}
                  </div>
                </div>
              </div>
            </Glass>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// BLOC 2 — PARCOURS (CV)
// ══════════════════════════════════════════════════════════════════════════════
function BlocCV() {
  const experiences = [
    {
      period: "SEP 2024 → PRÉSENT",
      role: "Vice-Président & Head of Investment",
      org: "Kryptosphère NEOMA",
      loc: "Reims",
      bullets: [
        "Gestion active du portefeuille spot & DeFi de l'association",
        "Développement en vibe-coding d'un terminal on-chain de tracking en temps réel",
        "Stratégies Delta Neutral sur Perps DEX — farming de points et d'airdrops",
        "Analyses fondamentales et macro · rédaction d'articles géopolitique × Web3",
      ],
      tags: ["Delta Neutral", "On-Chain Terminal", "Portfolio Management", "Python"],
    },
    {
      period: "MAI 2025 · 3 MOIS",
      role: "Stagiaire Finance",
      org: "Crédit Agricole Centre France",
      loc: "Clermont-Ferrand",
      bullets: [
        "Chantier Tarification 2026 — modélisation des grilles tarifaires",
        "Reporting des portefeuilles des chargés d'affaires",
        "Missions KYC : conformité réglementaire et due diligence",
      ],
      tags: ["Reporting", "KYC", "Excel"],
    },
    {
      period: "JUIL. 2023 · 1 MOIS",
      role: "Emballage & Magasin Technique",
      org: "Banque de France — Imprimerie Fiduciaire",
      loc: "Chamalières",
      bullets: [
        "Traitement & emballage de billets en environnement haute sécurité",
        "Gestion des stocks et inventaire du magasin technique",
      ],
      tags: ["Fiduciaire", "Haute Sécurité"],
    },
  ];

  const education = [
    {
      year: "2025–2026",
      deg: "MSc International Finance",
      school: "NEOMA Business School · Reims",
      detail: "CFA Level 1 Candidate · FSA · Equity · Fixed Income · Derivatives · Portfolio Mgmt · Economics",
      color: "#3b82f6",
    },
    {
      year: "2024–2025",
      deg: "Pré-Master — Programme Grande École",
      school: "NEOMA Business School · Reims",
      detail: "English Track",
      color: "#60a5fa",
    },
    {
      year: "2022–2024",
      deg: "Classe Préparatoire Voie EC",
      school: "Clermont-Ferrand",
      detail: "Économie · Sociologie · Mathématiques Appliquées",
      color: "#93c5fd",
    },
    {
      year: "2021–2022",
      deg: "Baccalauréat Général — Mention",
      school: "Lycée René Descartes · Cournon d'Auvergne",
      detail: "Spécialités SES & HGG",
      color: "#bfdbfe",
    },
  ];

  const skills = [
    { cat: "Finance de marché", items: ["CFA Level 1", "Analyse Macro", "Fixed Income", "Derivatives", "Equity Valuation", "Portfolio Mgmt"] },
    { cat: "Web3 / On-chain", items: ["Delta Neutral", "OI / Funding Rates", "Airdrop Farming", "Hyperliquid", "Variational", "Extended", "HyperEVM"] },
    { cat: "Programmation", items: ["Python", "SQL", "VBA", "Excel Avancé", "On-Chain Analytics"] },
    { cat: "Langues", items: ["Français (natif)", "Anglais C1", "Espagnol B1"] },
  ];

  return (
    <section style={{ background: "rgba(255,255,255,0.015)", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 820, margin: "0 auto", padding: "clamp(64px, 8vw, 100px) clamp(20px, 5vw, 48px)" }}>
        <FadeIn>
          <div style={{ marginBottom: 6 }}>
            <span style={{ fontFamily: "monospace", fontSize: 10, color: "#3b82f6", letterSpacing: "0.16em" }}>02 / PARCOURS</span>
          </div>
          <h2 style={{ fontSize: "clamp(22px, 4vw, 38px)", fontWeight: 800, fontFamily: "monospace", letterSpacing: "-0.025em", marginBottom: 52, color: "#fff", lineHeight: 1.1 }}>
            Track Record<span style={{ color: "#3b82f6" }}>.</span>
          </h2>
        </FadeIn>

        {/* ── EXPÉRIENCES ── */}
        <SectionHead label="EXPÉRIENCES PROFESSIONNELLES" />
        {experiences.map((e, i) => (
          <Entry
            key={i}
            {...e}
            isLast={i === experiences.length - 1}
            delay={0.06 * i}
          />
        ))}

        {/* ── FORMATION ── */}
        <div style={{ marginTop: 52 }}>
          <SectionHead label="FORMATION" />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {education.map((e, i) => (
              <FadeIn key={i} delay={0.05 * i}>
                <div style={{
                  padding: "14px 18px", borderRadius: 8,
                  background: "rgba(255,255,255,0.02)",
                  border: `1px solid rgba(59,130,246,0.12)`,
                  borderLeft: `2px solid ${e.color}`,
                  display: "grid", gridTemplateColumns: "80px 1fr", gap: "0 16px",
                  alignItems: "start",
                }}>
                  <span style={{ fontFamily: "monospace", fontSize: 10, color: e.color, letterSpacing: "0.08em", paddingTop: 2 }}>{e.year}</span>
                  <div>
                    <div style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.85)", marginBottom: 2 }}>{e.deg}</div>
                    <div style={{ fontFamily: "monospace", fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: e.detail ? 4 : 0 }}>{e.school}</div>
                    {e.detail && <div style={{ fontFamily: "monospace", fontSize: 10.5, color: "rgba(255,255,255,0.25)", lineHeight: 1.6 }}>{e.detail}</div>}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* ── COMPÉTENCES ── */}
        <div style={{ marginTop: 52 }}>
          <SectionHead label="COMPÉTENCES" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
            {skills.map((s, i) => (
              <FadeIn key={i} delay={0.04 * i}>
                <div>
                  <div style={{ fontFamily: "monospace", fontSize: 9, color: "#3b82f6", letterSpacing: "0.16em", fontWeight: 700, marginBottom: 8 }}>{s.cat.toUpperCase()}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {s.items.map(item => <Tag key={item}>{item}</Tag>)}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// FOOTER
// ══════════════════════════════════════════════════════════════════════════════
function Footer() {
  const links = [
    { icon: <Linkedin size={14} />, label: "LinkedIn", href: "https://linkedin.com", sub: "Arthur Contamine" },
    { icon: <Mail size={14} />, label: "Email", href: "mailto:arthur.contamine.24@neoma-bs.com", sub: "arthur.contamine.24@neoma-bs.com" },
    { icon: <Phone size={14} />, label: "Téléphone", href: "tel:+33635416170", sub: "06 35 41 61 70" },
  ];

  return (
    <footer style={{ maxWidth: 820, margin: "0 auto", padding: "52px clamp(20px, 5vw, 48px) 44px" }}>
      <FadeIn>
        <div style={{ height: 1, background: "rgba(255,255,255,0.06)", marginBottom: 40 }} />
        <div style={{ marginBottom: 8 }}>
          <span style={{ fontFamily: "monospace", fontSize: 10, color: "#3b82f6", letterSpacing: "0.16em" }}>CONTACT</span>
        </div>
        <h3 style={{ fontSize: "clamp(20px, 3.5vw, 32px)", fontWeight: 800, fontFamily: "monospace", letterSpacing: "-0.025em", marginBottom: 32, color: "#fff", lineHeight: 1.1 }}>
          Disponible dès Janvier 2027<span style={{ color: "#3b82f6" }}>.</span>
        </h3>
      </FadeIn>

      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 44 }}>
        {links.map((l, i) => (
          <FadeIn key={l.label} delay={0.06 * i}>
            <motion.a
              href={l.href}
              target={l.href.startsWith("http") ? "_blank" : undefined}
              whileHover={{ x: 4 }}
              style={{
                display: "flex", alignItems: "center", gap: 12,
                padding: "14px 18px", borderRadius: 8,
                border: "1px solid rgba(255,255,255,0.06)",
                background: "rgba(255,255,255,0.018)",
                textDecoration: "none", color: "inherit",
                transition: "border-color 0.2s",
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = "rgba(59,130,246,0.3)"}
              onMouseLeave={e => e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"}
            >
              <span style={{ color: "#3b82f6", flexShrink: 0 }}>{l.icon}</span>
              <span style={{ fontFamily: "monospace", fontSize: 10, color: "rgba(255,255,255,0.28)", letterSpacing: "0.1em", minWidth: 80 }}>{l.label}</span>
              <span style={{ fontFamily: "monospace", fontSize: 12, color: "rgba(255,255,255,0.55)", wordBreak: "break-all" }}>{l.sub}</span>
              <ExternalLink size={11} style={{ marginLeft: "auto", color: "rgba(255,255,255,0.15)", flexShrink: 0 }} />
            </motion.a>
          </FadeIn>
        ))}
      </div>

      <FadeIn>
        <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
          <span style={{ fontFamily: "monospace", fontSize: 10, color: "rgba(255,255,255,0.12)", letterSpacing: "0.08em" }}>
            Arthur Contamine · NEOMA BS 2025–2028 · Reims
          </span>
          <span style={{ fontFamily: "monospace", fontSize: 10, color: "rgba(255,255,255,0.1)", letterSpacing: "0.08em" }}>
            Stage 6 mois · Jan 2027
          </span>
        </div>
      </FadeIn>
    </footer>
  );
}

// ══════════════════════════════════════════════════════════════════════════════
// APP
// ══════════════════════════════════════════════════════════════════════════════
export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body {
          background: #000;
          color: #fff;
          font-family: 'JetBrains Mono', 'Fira Code', 'Courier New', monospace;
          -webkit-font-smoothing: antialiased;
          overflow-x: hidden;
        }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: rgba(59,130,246,0.3); border-radius: 2px; }
        ::selection { background: rgba(59,130,246,0.25); color: #fff; }
      `}</style>

      {/* Subtle top glow */}
      <div style={{ position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)", width: "min(700px, 100vw)", height: 280, background: "radial-gradient(ellipse at top, rgba(59,130,246,0.055) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <Header />
      <main style={{ position: "relative", zIndex: 1 }}>
        <BlocPassion />
        <BlocCV />
      </main>
      <Footer />
    </>
  );
}
