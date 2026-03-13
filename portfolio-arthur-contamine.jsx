import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Mail, Phone, Linkedin, TrendingUp, Activity,
  Zap, Database, BarChart2, Layers, ArrowUpRight,
  Download, ChevronDown
} from "lucide-react";

// ─── Particle Canvas ───────────────────────────────────────────────────────────
function ParticleGrid({ mousePos }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    const spacing = 60;
    const buildGrid = () => {
      const cols = Math.ceil(canvas.width / spacing) + 1;
      const rows = Math.ceil(canvas.height / spacing) + 1;
      particlesRef.current = [];
      for (let i = 0; i < cols; i++)
        for (let j = 0; j < rows; j++)
          particlesRef.current.push({ ox: i * spacing, oy: j * spacing });
    };
    buildGrid();
    window.addEventListener("resize", buildGrid);
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = mousePos.current?.x ?? canvas.width / 2;
      const my = mousePos.current?.y ?? canvas.height / 2;
      particlesRef.current.forEach((p) => {
        const dx = mx - p.ox; const dy = my - p.oy;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const force = Math.max(0, 130 - dist) / 130;
        const x = p.ox - dx * force * 0.13;
        const y = p.oy - dy * force * 0.13;
        ctx.beginPath();
        ctx.arc(x, y, 1 + force * 1.6, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96,165,250,${0.07 + force * 0.38})`;
        ctx.fill();
      });
      animRef.current = requestAnimationFrame(draw);
    };
    draw();
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", buildGrid);
      cancelAnimationFrame(animRef.current);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: "fixed", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 0, opacity: 0.55 }} />;
}

// ─── Glass Card ────────────────────────────────────────────────────────────────
function GlassCard({ children, accent = "blue", delay = 0, style: s = {} }) {
  const b = { blue: "rgba(59,130,246,0.28)", violet: "rgba(139,92,246,0.28)", cyan: "rgba(34,211,238,0.22)", emerald: "rgba(52,211,153,0.22)" };
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ background: "rgba(255,255,255,0.025)", backdropFilter: "blur(18px)", border: `1px solid ${b[accent]}`, borderRadius: 16, boxShadow: `0 0 36px ${b[accent]}`, position: "relative", overflow: "hidden", ...s }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 1, background: `linear-gradient(90deg, transparent, ${b[accent]}, transparent)` }} />
      {children}
    </motion.div>
  );
}

// ─── Stat Pill ─────────────────────────────────────────────────────────────────
function StatPill({ label, value, color }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "12px 22px", borderRadius: 12, background: "rgba(255,255,255,0.035)", border: `1px solid ${color}30`, gap: 4 }}>
      <span style={{ fontSize: 21, fontWeight: 700, color, fontFamily: "'Space Mono', monospace" }}>{value}</span>
      <span style={{ fontSize: 10, color: "rgba(255,255,255,0.38)", letterSpacing: "0.12em", textTransform: "uppercase" }}>{label}</span>
    </div>
  );
}

// ─── Timeline Item ─────────────────────────────────────────────────────────────
function TimelineItem({ year, role, org, location, points, accent, delay = 0 }) {
  return (
    <motion.div initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay }} style={{ display: "flex", gap: 18, marginBottom: 30 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: 14 }}>
        <div style={{ width: 11, height: 11, borderRadius: "50%", background: accent, boxShadow: `0 0 10px ${accent}`, flexShrink: 0 }} />
        <div style={{ width: 1, flex: 1, background: "rgba(255,255,255,0.07)", marginTop: 5 }} />
      </div>
      <div style={{ flex: 1, paddingBottom: 6 }}>
        <div style={{ fontSize: 10, color: accent, fontFamily: "'Space Mono', monospace", letterSpacing: "0.08em", marginBottom: 3 }}>{year}</div>
        <div style={{ fontSize: 15, fontWeight: 600, color: "rgba(255,255,255,0.9)", marginBottom: 2 }}>{role}</div>
        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.38)", marginBottom: 9 }}>{org} · {location}</div>
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 5 }}>
          {points.map((p, i) => (
            <li key={i} style={{ fontSize: 13, color: "rgba(255,255,255,0.55)", display: "flex", gap: 7, alignItems: "flex-start" }}>
              <span style={{ color: accent, marginTop: 3, flexShrink: 0 }}>›</span>{p}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

// ─── Header ────────────────────────────────────────────────────────────────────
function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 28px", height: 62,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: scrolled ? "rgba(2,2,2,0.88)" : "transparent",
        backdropFilter: scrolled ? "blur(22px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(59,130,246,0.1)" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <span style={{ fontFamily: "'Space Mono', monospace", fontSize: 13, color: "rgba(255,255,255,0.45)", letterSpacing: "0.06em" }}>
        AC<span style={{ color: "#3b82f6" }}>.</span>fin
      </span>

      <motion.a
        href="/CV_Arthur_Contamine.pdf"
        download
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        style={{
          display: "flex", alignItems: "center", gap: 7,
          padding: "8px 18px", borderRadius: 9,
          background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.4)",
          color: "#60a5fa", fontSize: 12, fontWeight: 600, textDecoration: "none",
          letterSpacing: "0.05em", fontFamily: "'Space Mono', monospace",
          boxShadow: "0 0 18px rgba(59,130,246,0.15)",
        }}
      >
        <Download size={13} />
        Download CV (PDF)
      </motion.a>
    </motion.header>
  );
}

// ─── Hero ───────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "120px 24px 80px", position: "relative", zIndex: 1 }}>
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }} style={{ maxWidth: 780 }}>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 18px", borderRadius: 20, background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.22)", marginBottom: 32, fontSize: 12, color: "#93c5fd", fontFamily: "'Space Mono', monospace", letterSpacing: "0.06em" }}>
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e", display: "inline-block" }} />
          Stage 6 mois · Disponible Janvier 2027
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }}
          style={{ fontSize: "clamp(38px, 7.5vw, 82px)", fontWeight: 800, lineHeight: 1.04, letterSpacing: "-0.03em", margin: "0 0 14px", fontFamily: "'Syne', sans-serif", background: "linear-gradient(135deg, #ffffff 0%, #93c5fd 55%, #a78bfa 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Arthur Contamine
        </motion.h1>

        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.6 }}
          style={{ fontSize: "clamp(20px, 4vw, 34px)", fontWeight: 600, marginBottom: 22, color: "rgba(255,255,255,0.72)", lineHeight: 1.3 }}>
          Bridging <span style={{ color: "#60a5fa" }}>TradFi</span> <span style={{ color: "rgba(255,255,255,0.3)" }}>&</span> <span style={{ color: "#a78bfa" }}>DeFi</span>
        </motion.div>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
          style={{ fontSize: 14, color: "rgba(255,255,255,0.38)", letterSpacing: "0.04em", marginBottom: 46, fontFamily: "'Space Mono', monospace", lineHeight: 1.85 }}>
          MSc International Finance @ NEOMA BS · CFA Level 1 Candidate · Web3 Native
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.82 }}
          style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: "center", marginBottom: 48 }}>
          <StatPill label="Blockchain Since" value="2022" color="#3b82f6" />
          <StatPill label="CFA Status" value="L1" color="#a78bfa" />
          <StatPill label="Stage dispo" value="Jan 27" color="#22d3ee" />
          <StatPill label="Durée" value="6 mois" color="#34d399" />
        </motion.div>

        <motion.a href="#vision" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}
          style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: 6, color: "rgba(255,255,255,0.2)", textDecoration: "none" }}>
          <span style={{ fontSize: 11, letterSpacing: "0.1em", fontFamily: "'Space Mono', monospace" }}>SCROLL</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}><ChevronDown size={17} /></motion.div>
        </motion.a>
      </motion.div>
    </section>
  );
}

// ─── Vision ─────────────────────────────────────────────────────────────────────
function Vision() {
  const cards = [
    {
      accent: "blue", color: "#60a5fa", icon: <Zap size={17} />,
      title: "Conviction Bitcoin",
      text: "Depuis 2022, Bitcoin m'intéresse comme révolution monétaire et civilisationnelle — pas comme ticker. Rareté programmée, résistance à la censure, souveraineté individuelle : des propositions de valeur que j'analyse avec la rigueur d'un macro analyst, en croisant cycles de liquidité et politiques monétaires des banques centrales.",
    },
    {
      accent: "violet", color: "#a78bfa", icon: <BarChart2 size={17} />,
      title: "Macro + OI Analysis",
      text: "Je ne lis pas les prix, je lis les marchés. Open Interest, funding rates, biais directionnel des aggregators — je trade l'infrastructure, pas l'émotion. Cette lecture top-down des flux de capitaux nourrit chaque décision d'allocation, qu'elle soit on-chain ou sur des marchés traditionnels.",
    },
    {
      accent: "cyan", color: "#22d3ee", icon: <Layers size={17} />,
      title: "TradFi × DeFi",
      text: "Le MSc NEOMA et la prépa CFA me donnent le langage institutionnel : valorisation, gestion du risque, réglementation. Ma pratique quotidienne des Perps DEX — stratégies Delta Neutral, farming de points, on-chain analytics — me donne l'avantage opérationnel. Les deux disciplines se renforcent.",
    },
  ];

  return (
    <section id="vision" style={{ padding: "100px 24px", maxWidth: 920, margin: "0 auto", position: "relative", zIndex: 1 }}>
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 48 }}>
          <div style={{ width: 32, height: 1, background: "rgba(59,130,246,0.5)" }} />
          <span style={{ fontSize: 11, color: "#60a5fa", letterSpacing: "0.15em", fontFamily: "'Space Mono', monospace" }}>01 / THE ALPHA STORY</span>
        </div>
      </motion.div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
        {cards.map((c, i) => (
          <GlassCard key={c.title} accent={c.accent} delay={i * 0.1}>
            <div style={{ padding: 26 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <div style={{ padding: 8, borderRadius: 10, background: `${c.color}14`, color: c.color }}>{c.icon}</div>
                <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.82)" }}>{c.title}</span>
              </div>
              <p style={{ fontSize: 13.5, color: "rgba(255,255,255,0.48)", lineHeight: 1.78, margin: 0 }}>{c.text}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

// ─── On-Chain Activity ──────────────────────────────────────────────────────────
function OnChain() {
  const protocols = [
    {
      name: "Hyperliquid",
      type: "Perps DEX",
      status: "Active",
      color: "#22d3ee",
      accent: "cyan",
      icon: <TrendingUp size={18} />,
      desc: "Trading de perpétuels décentralisés sur le Perps DEX le plus liquide de l'écosystème. Mise en place de stratégies Delta Neutral sur des actifs à faible Open Interest (OI) afin d'optimiser le farming de points et maximiser le rendement du capital exposé. Monitoring continu des funding rates pour identifier les déséquilibres directionnels exploitables.",
      tags: ["Delta Neutral", "OI Monitoring", "Funding Rates", "Points Farming"],
    },
    {
      name: "Variational",
      type: "Perps DEX",
      status: "Active",
      color: "#a78bfa",
      accent: "violet",
      icon: <Activity size={18} />,
      desc: "Déploiement de stratégies Delta Neutral sur Variational, second Perps DEX de mon allocation. Exploitation des inefficiences de funding entre protocoles pour générer un rendement non-directionnel. Gestion active du capital exposé en fonction des niveaux d'OI et de la profondeur du carnet d'ordres.",
      tags: ["Delta Neutral", "Cross-Protocol Arb", "Capital Efficiency", "Non-Directionnel"],
    },
    {
      name: "KRYPTOSPHERE® NEOMA — Secure Terminal",
      type: "Projet Builder",
      status: "Vibe-Coded",
      color: "#34d399",
      accent: "emerald",
      icon: <Database size={18} />,
      desc: "Développement en vibe-coding d'un outil de tracking on-chain en temps réel, permettant de monitorer directement les flux et les positions du portefeuille de l'association. Architecture full-stack : data pipelines Python, agrégation des données on-chain, dashboard interactif. Automatisation complète du reporting d'investissement.",
      tags: ["Vibe-Coded", "On-Chain Tracking", "Python Pipelines", "Real-Time Dashboard"],
      isProject: true,
    },
  ];

  return (
    <section id="on-chain" style={{ padding: "100px 24px", maxWidth: 920, margin: "0 auto", position: "relative", zIndex: 1 }}>
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
          <div style={{ width: 32, height: 1, background: "rgba(34,211,238,0.5)" }} />
          <span style={{ fontSize: 11, color: "#22d3ee", letterSpacing: "0.15em", fontFamily: "'Space Mono', monospace" }}>02 / LIVE ON-CHAIN ACTIVITY</span>
        </div>
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.28)", fontFamily: "'Space Mono', monospace", marginBottom: 40, marginLeft: 44 }}>Positions actives · Stratégies Delta Neutral en cours</p>
      </motion.div>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {protocols.map((p, i) => (
          <GlassCard key={p.name} accent={p.accent} delay={i * 0.1}>
            <div style={{ padding: 24 }}>
              <div style={{ display: "flex", gap: 18, alignItems: "flex-start", flexWrap: "wrap" }}>
                <div style={{ padding: 10, borderRadius: 12, background: `${p.color}12`, color: p.color, flexShrink: 0 }}>{p.icon}</div>
                <div style={{ flex: 1, minWidth: 220 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "rgba(255,255,255,0.9)" }}>{p.name}</span>
                    <span style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", fontFamily: "'Space Mono', monospace", background: "rgba(255,255,255,0.04)", padding: "2px 8px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.08)" }}>{p.type}</span>
                    <span style={{ fontSize: 10, padding: "3px 10px", borderRadius: 20, background: `${p.color}12`, color: p.color, border: `1px solid ${p.color}30`, fontFamily: "'Space Mono', monospace" }}>● {p.status}</span>
                  </div>
                  <p style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.72, margin: "0 0 12px" }}>{p.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {p.tags.map(t => (
                      <span key={t} style={{ fontSize: 10, padding: "3px 10px", borderRadius: 20, background: `${p.color}0C`, color: p.color, border: `1px solid ${p.color}25`, fontFamily: "'Space Mono', monospace" }}>{t}</span>
                    ))}
                  </div>
                </div>
                {p.isProject && (
                  <motion.a href="#" whileHover={{ scale: 1.04, y: -1 }}
                    style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 15px", borderRadius: 9, background: "rgba(52,211,153,0.08)", border: "1px solid rgba(52,211,153,0.28)", color: "#34d399", fontSize: 12, textDecoration: "none", fontWeight: 600, flexShrink: 0, alignSelf: "center" }}>
                    View Terminal <ArrowUpRight size={12} />
                  </motion.a>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}

// ─── Professional Track ─────────────────────────────────────────────────────────
function ProfessionalTrack() {
  const xp = [
    {
      year: "Sep 2024 → Présent",
      role: "Vice-Président & Head of Investment",
      org: "Kryptosphère NEOMA", location: "Reims",
      accent: "#34d399",
      points: [
        "Gestion active d'un portefeuille spot et DeFi — stratégies Delta Neutral sur Perps DEX",
        "Vibe-coding du Secure Terminal : outil de tracking on-chain en temps réel, pipelines Python",
        "Production d'analyses fondamentales et macro sur les projets blockchain",
        "Animation du pôle investissement et publication d'articles géopolitique × Web3",
      ],
    },
    {
      year: "Mai 2025 · 3 mois",
      role: "Stagiaire Finance",
      org: "Crédit Agricole Centre France", location: "Clermont-Ferrand",
      accent: "#60a5fa",
      points: [
        "Chantier Tarification 2026 : modélisation et analyse des grilles tarifaires",
        "Reporting des portefeuilles des chargés d'affaires",
        "Missions KYC : conformité réglementaire et due diligence clients",
      ],
    },
    {
      year: "Juil. 2023 · 1 mois",
      role: "Emballage & Magasin Technique",
      org: "Banque de France — Imprimerie Fiduciaire", location: "Chamalières",
      accent: "#a78bfa",
      points: [
        "Traitement et emballage de billets en environnement haute sécurité",
        "Gestion des stocks et inventaire du magasin technique",
        "Opérations de tri et destruction fiduciaire",
      ],
    },
  ];

  const edu = [
    { year: "2025–2026", title: "MSc International Finance", sub: "NEOMA BS · CFA Level 1 Candidate", c: "#60a5fa" },
    { year: "2024–2025", title: "Pré-Master Programme Grande École", sub: "NEOMA BS · English Track", c: "#a78bfa" },
    { year: "2022–2024", title: "CPGE Voie EC", sub: "Clermont-Ferrand · Éco / Socio / Maths", c: "#34d399" },
  ];

  const stack = ["Python", "SQL", "VBA", "Excel", "On-Chain Analytics", "Delta Neutral", "OI / Funding Rates", "Hyperliquid", "Variational", "CFA L1", "Macro Research", "Français (natif)", "English C1", "Español B1"];

  return (
    <section id="track" style={{ padding: "100px 24px", maxWidth: 920, margin: "0 auto", position: "relative", zIndex: 1 }}>
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 48 }}>
          <div style={{ width: 32, height: 1, background: "rgba(139,92,246,0.5)" }} />
          <span style={{ fontSize: 11, color: "#a78bfa", letterSpacing: "0.15em", fontFamily: "'Space Mono', monospace" }}>03 / PROFESSIONAL TRACK</span>
        </div>
      </motion.div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 48 }}>
        <div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", letterSpacing: "0.12em", marginBottom: 28, fontFamily: "'Space Mono', monospace" }}>EXPÉRIENCES</div>
          {xp.map((e, i) => <TimelineItem key={i} {...e} delay={i * 0.1} />)}
        </div>

        <div>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", letterSpacing: "0.12em", marginBottom: 24, fontFamily: "'Space Mono', monospace" }}>FORMATION</div>
          {edu.map((e, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              style={{ marginBottom: 12, padding: "13px 17px", borderRadius: 11, background: "rgba(255,255,255,0.025)", border: `1px solid ${e.c}20`, borderLeft: `3px solid ${e.c}` }}>
              <div style={{ fontSize: 10, color: e.c, fontFamily: "'Space Mono', monospace", marginBottom: 3 }}>{e.year}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.85)" }}>{e.title}</div>
              <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.33)" }}>{e.sub}</div>
            </motion.div>
          ))}

          <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", letterSpacing: "0.12em", margin: "32px 0 18px", fontFamily: "'Space Mono', monospace" }}>STACK & COMPÉTENCES</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
            {stack.map((s, i) => (
              <motion.span key={s} initial={{ opacity: 0, scale: 0.88 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.03 }}
                style={{ fontSize: 10.5, padding: "4px 11px", borderRadius: 20, background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.09)", color: "rgba(255,255,255,0.48)", fontFamily: "'Space Mono', monospace" }}>
                {s}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Contact ────────────────────────────────────────────────────────────────────
function Contact() {
  const links = [
    { icon: <Linkedin size={15} />, label: "LinkedIn", sub: "Arthur Contamine", href: "https://linkedin.com", color: "#60a5fa" },
    { icon: <Mail size={15} />, label: "Email", sub: "arthur.contamine.24@neoma-bs.com", href: "mailto:arthur.contamine.24@neoma-bs.com", color: "#a78bfa" },
    { icon: <Phone size={15} />, label: "Téléphone", sub: "+33 6 35 41 61 70", href: "tel:+33635416170", color: "#34d399" },
  ];

  return (
    <section id="connect" style={{ padding: "80px 24px 64px", maxWidth: 720, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 32 }}>
          <div style={{ width: 32, height: 1, background: "rgba(52,211,153,0.45)" }} />
          <span style={{ fontSize: 11, color: "#34d399", letterSpacing: "0.15em", fontFamily: "'Space Mono', monospace" }}>04 / CONTACT</span>
          <div style={{ width: 32, height: 1, background: "rgba(52,211,153,0.45)" }} />
        </div>

        <h2 style={{ fontSize: "clamp(24px, 5vw, 44px)", fontWeight: 800, marginBottom: 14, fontFamily: "'Syne', sans-serif", letterSpacing: "-0.02em", background: "linear-gradient(135deg, #fff, #a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
          Let's build the future of finance.
        </h2>

        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.32)", marginBottom: 42, lineHeight: 1.8, fontFamily: "'Space Mono', monospace" }}>
          Stage Finance · 6 mois · Finance / Crypto / Market Making<br />
          Disponible à partir de Janvier 2027
        </p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10, marginBottom: 52 }}>
          {links.map((l) => (
            <motion.a key={l.label} href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined}
              whileHover={{ scale: 1.03, y: -2 }} whileTap={{ scale: 0.97 }}
              style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "18px 14px", borderRadius: 12, background: `${l.color}08`, border: `1px solid ${l.color}25`, color: l.color, textDecoration: "none", boxShadow: `0 0 20px ${l.color}10`, transition: "box-shadow 0.2s" }}>
              <div style={{ padding: 9, borderRadius: 9, background: `${l.color}12` }}>{l.icon}</div>
              <span style={{ fontSize: 12, fontWeight: 700, color: "rgba(255,255,255,0.8)", letterSpacing: "0.04em" }}>{l.label}</span>
              <span style={{ fontSize: 11, color: "rgba(255,255,255,0.33)", wordBreak: "break-all", textAlign: "center", fontFamily: "'Space Mono', monospace", lineHeight: 1.5 }}>{l.sub}</span>
            </motion.a>
          ))}
        </div>

        <div style={{ paddingTop: 24, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
          <p style={{ fontSize: 10.5, color: "rgba(255,255,255,0.15)", fontFamily: "'Space Mono', monospace" }}>
            Arthur Contamine · NEOMA BS 2025–2028 · Reims, France
          </p>
        </div>
      </motion.div>
    </section>
  );
}

// ─── App ────────────────────────────────────────────────────────────────────────
export default function App() {
  const mousePos = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const h = (e) => { mousePos.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", h);
    return () => window.removeEventListener("mousemove", h);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=Space+Mono:wght@400;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        body { background: #020202; color: #fff; font-family: system-ui, sans-serif; overflow-x: hidden; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #020202; }
        ::-webkit-scrollbar-thumb { background: rgba(59,130,246,0.25); border-radius: 3px; }
        ::selection { background: rgba(139,92,246,0.28); color: #fff; }
      `}</style>

      <div style={{ position: "fixed", top: "-10%", left: "50%", transform: "translateX(-50%)", width: 800, height: 500, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(59,130,246,0.065) 0%, transparent 72%)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: "15%", right: "5%", width: 500, height: 400, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(139,92,246,0.045) 0%, transparent 70%)", pointerEvents: "none", zIndex: 0 }} />

      <ParticleGrid mousePos={mousePos} />
      <Header />
      <main style={{ position: "relative", zIndex: 1 }}>
        <Hero />
        <Vision />
        <OnChain />
        <ProfessionalTrack />
        <Contact />
      </main>
    </>
  );
}
