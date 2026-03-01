"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Playfair_Display, DM_Sans } from "next/font/google";

// ─── Fonts ─────────────────────────────────────────────────────────────────
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
});
const dm = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

// ─── Palette ────────────────────────────────────────────────────────────────
const C = {
  bg:          "#06080d",
  bgDeep:      "#040609",
  bgCard:      "#0b0e16",
  bgCardHover: "#0f1320",
  gold:        "#c8922f",
  goldLight:   "#e4b84a",
  goldSubtle:  "rgba(200,146,47,0.15)",
  goldBorder:  "rgba(200,146,47,0.18)",
  goldBorderH: "rgba(200,146,47,0.5)",
  text:        "#ede8da",
  textSub:     "#7b8ea8",
  textMuted:   "#3e4d63",
  rule:        "rgba(255,255,255,0.055)",
};

// ─── Scroll-fade hook ───────────────────────────────────────────────────────
function useFadeIn(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect(); }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, on };
}

// ─── Fade style helper ──────────────────────────────────────────────────────
function fade(on: boolean, delay = 0): React.CSSProperties {
  return {
    opacity:    on ? 1 : 0,
    transform:  on ? "translateY(0)" : "translateY(22px)",
    transition: `opacity 0.85s cubic-bezier(0.4,0,0.2,1) ${delay}ms,
                 transform 0.85s cubic-bezier(0.4,0,0.2,1) ${delay}ms`,
  };
}

// ─── Menu data ──────────────────────────────────────────────────────────────
const drinks = [
  {
    tag:   "Pour Over · Light Roast",
    name:  "The Vigil",
    desc:  "Ethiopian Yirgacheffe, washed process. Jasmine, citrus peel, a long floral finish. Ground to order at 93°.",
    price: "$6",
  },
  {
    tag:   "Cortado",
    name:  "Early Burn",
    desc:  "Two ristretto shots, pulled tight. A measure of raw orange blossom honey if you ask. We suggest you ask.",
    price: "$4.75",
  },
  {
    tag:   "Cold Brew · Black",
    name:  "The Night Shift",
    desc:  "22-hour steep. Single origin Guatemala. Served black over one large cube. Complex enough you'll want to slow down.",
    price: "$5.50",
  },
  {
    tag:   "Oat Latte",
    name:  "Pale Gold",
    desc:  "Oat milk, house-made saffron syrup, one crack of cardamom. An act of quiet extravagance at an unreasonable hour.",
    price: "$6.50",
  },
];

// ─── Drink Card ─────────────────────────────────────────────────────────────
function DrinkCard({
  d, visible, delay,
}: {
  d: (typeof drinks)[0]; visible: boolean; delay: number;
}) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        padding:    "2.5rem 2.25rem 2.25rem",
        background: hov ? C.bgCardHover : C.bgCard,
        cursor:     "default",
        position:   "relative",
        overflow:   "hidden",
        ...fade(visible, delay),
        transition: `opacity 0.75s ease ${delay}ms, transform 0.75s ease ${delay}ms, background 0.3s`,
      }}
    >
      {/* top accent */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: "2px",
        background: `linear-gradient(90deg, ${C.gold} 0%, transparent 80%)`,
        opacity: hov ? 1 : 0, transition: "opacity 0.35s",
      }} />

      <div style={{
        fontSize: "0.62rem", letterSpacing: "0.28em",
        textTransform: "uppercase", color: C.gold,
        fontFamily: dm.style.fontFamily, fontWeight: 500,
        marginBottom: "1.1rem",
      }}>
        {d.tag}
      </div>

      <div style={{
        fontFamily: playfair.style.fontFamily, fontStyle: "italic",
        fontSize: "1.5rem", fontWeight: 700, lineHeight: 1.15,
        color: C.text, marginBottom: "0.9rem",
      }}>
        {d.name}
      </div>

      <p style={{
        fontSize: "0.875rem", color: "#63778f",
        lineHeight: 1.8, fontWeight: 300, marginBottom: "1.6rem",
      }}>
        {d.desc}
      </p>

      <div style={{
        fontFamily: playfair.style.fontFamily,
        fontSize: "1.1rem", fontWeight: 500,
        color: hov ? C.gold : "rgba(200,146,47,0.55)",
        transition: "color 0.35s",
      }}>
        {d.price}
      </div>
    </div>
  );
}

// ─── Nav link ───────────────────────────────────────────────────────────────
function NavLink({ href, children }: { href: string; children: string }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontSize: "0.72rem", letterSpacing: "0.18em",
        textTransform: "uppercase", fontWeight: 500,
        color: hov ? C.gold : C.textSub,
        textDecoration: "none", transition: "color 0.25s",
      }}
    >
      {children}
    </a>
  );
}

// ─── Page ───────────────────────────────────────────────────────────────────
export default function DuskAndGrind() {
  const [scrolled,     setScrolled]     = useState(false);
  const [heroVisible,  setHeroVisible]  = useState(false);
  const menu   = useFadeIn();
  const about  = useFadeIn(0.08);
  const footer = useFadeIn(0.08);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 80);
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, []);

  return (
    <div
      style={{
        fontFamily: dm.style.fontFamily,
        background: C.bg,
        color: C.text,
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <style>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: rgba(200,146,47,0.28); color: #ede8da; }
        a { color: inherit; text-decoration: none; }

        @keyframes horizonPulse {
          0%, 100% { opacity: 0.5; }
          50%       { opacity: 1; }
        }

        @media (max-width: 700px) {
          .about-grid  { grid-template-columns: 1fr !important; gap: 3rem !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .footer-brand{ grid-column: 1 / -1 !important; }
          .hero-time   { display: none !important; }
          .nav-links   { gap: 1.5rem !important; }
        }
      `}</style>

      {/* ══════════════════════════════════════════
          NAV
      ══════════════════════════════════════════ */}
      <nav style={{
        position:   "fixed", top: 0, left: 0, right: 0, zIndex: 60,
        padding:    "1.2rem clamp(1.5rem, 6vw, 5rem)",
        display:    "flex", justifyContent: "space-between", alignItems: "center",
        background: scrolled ? "rgba(6,8,13,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(18px) saturate(150%)" : "none",
        borderBottom: scrolled ? `1px solid ${C.goldBorder}` : "1px solid transparent",
        transition: "background 0.5s, backdrop-filter 0.5s, border-color 0.5s",
      }}>
        {/* Wordmark */}
        <div style={{
          fontFamily: playfair.style.fontFamily,
          fontStyle: "italic", fontSize: "1.2rem",
          fontWeight: 700, color: C.gold, letterSpacing: "0.015em",
        }}>
          Dusk&nbsp;&amp;&nbsp;Grind
        </div>

        {/* Links */}
        <div className="nav-links" style={{ display: "flex", gap: "2.5rem" }}>
          <NavLink href="#menu">Menu</NavLink>
          <NavLink href="#about">About</NavLink>
          <NavLink href="#visit">Visit</NavLink>
        </div>
      </nav>

      {/* ══════════════════════════════════════════
          HERO
      ══════════════════════════════════════════ */}
      <section style={{
        minHeight: "100vh",
        display: "flex", flexDirection: "column", justifyContent: "center",
        padding: "0 clamp(1.5rem, 8vw, 7rem)",
        position: "relative", overflow: "hidden",
        background: `
          radial-gradient(ellipse 100% 55% at 50% 108%, rgba(200,146,47,0.09) 0%, transparent 65%),
          radial-gradient(ellipse 55% 35% at 5%  95%,  rgba(160,100,25,0.07) 0%, transparent 55%),
          ${C.bgDeep}
        `,
      }}>
        {/* Horizon glow line */}
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          height: "1px",
          background: `linear-gradient(90deg,
            transparent 0%,
            rgba(200,146,47,0.15) 20%,
            rgba(200,146,47,0.45) 50%,
            rgba(200,146,47,0.15) 80%,
            transparent 100%
          )`,
          animation: "horizonPulse 6s ease-in-out infinite",
        }} />

        {/* Ghost time — decorative */}
        <div className="hero-time" style={{
          position: "absolute", right: "clamp(2rem, 7vw, 6rem)",
          top: "50%", transform: "translateY(-50%)",
          textAlign: "right",
          ...fade(heroVisible, 800),
        }}>
          <div style={{
            fontFamily: playfair.style.fontFamily,
            fontSize: "clamp(7rem, 18vw, 16rem)",
            fontWeight: 700, lineHeight: 0.85,
            color: "rgba(200,146,47,0.04)",
            letterSpacing: "-0.04em", userSelect: "none",
          }}>
            5:00
          </div>
          <div style={{
            fontSize: "0.62rem", letterSpacing: "0.4em",
            textTransform: "uppercase",
            color: "rgba(200,146,47,0.12)",
            marginTop: "0.75rem", userSelect: "none",
          }}>
            A·M
          </div>
        </div>

        {/* Main copy */}
        <div style={{ maxWidth: "700px", position: "relative" }}>
          {/* Eyebrow */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2.8rem", ...fade(heroVisible, 0) }}>
            <div style={{ width: "28px", height: "1px", background: C.gold, flexShrink: 0 }} />
            <span style={{
              fontSize: "0.66rem", letterSpacing: "0.32em",
              textTransform: "uppercase", color: C.gold, fontWeight: 500,
            }}>
              Dusk &amp; Grind — Open 5am to 3pm
            </span>
          </div>

          {/* H1 */}
          <h1 style={{
            fontFamily: playfair.style.fontFamily,
            fontStyle: "italic", fontWeight: 700,
            fontSize: "clamp(3rem, 8.5vw, 6.75rem)",
            lineHeight: 1.03, letterSpacing: "-0.025em",
            marginBottom: "2rem",
            ...fade(heroVisible, 140),
          }}>
            Before the world<br />
            <em style={{ color: C.gold, fontStyle: "normal" }}>finds you.</em>
          </h1>

          {/* Sub */}
          <p style={{
            fontSize: "clamp(0.97rem, 2vw, 1.12rem)",
            color: C.textSub, lineHeight: 1.8,
            maxWidth: "490px", fontWeight: 300,
            marginBottom: "3.5rem",
            ...fade(heroVisible, 290),
          }}>
            We open at 5am — for the freelancers, the writers, the early-shift
            workers who deserve somewhere real to land. No rush. No upsells.
            Just coffee made right, and time that belongs entirely to you.
          </p>

          {/* CTA */}
          <CtaLink href="#menu" visible={heroVisible} delay={440}>
            See the menu ↓
          </CtaLink>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          MENU
      ══════════════════════════════════════════ */}
      <section id="menu" ref={menu.ref} style={{
        padding: "8rem clamp(1.5rem, 6vw, 5rem)",
      }}>
        {/* Heading */}
        <div style={{ ...fade(menu.on), marginBottom: "4.5rem" }}>
          <Eyebrow>What we pour</Eyebrow>
          <h2 style={{
            fontFamily: playfair.style.fontFamily,
            fontStyle: "italic", fontWeight: 700,
            fontSize: "clamp(2.1rem, 5vw, 3.5rem)",
            letterSpacing: "-0.02em", lineHeight: 1.1, marginTop: "0.9rem",
            color: C.text,
          }}>
            The menu.
          </h2>
        </div>

        {/* Grid — hairline separators via 1px gap on coloured wrapper */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 290px), 1fr))",
          gap: "1px",
          background: C.rule,
          border: `1px solid ${C.rule}`,
          borderRadius: "3px",
          overflow: "hidden",
        }}>
          {drinks.map((d, i) => (
            <DrinkCard key={d.name} d={d} visible={menu.on} delay={i * 90} />
          ))}
        </div>

        <p style={{
          ...fade(menu.on, 500),
          marginTop: "1.75rem",
          fontSize: "0.75rem", color: C.textMuted,
          letterSpacing: "0.07em", textAlign: "center",
        }}>
          Full menu available in-store. Seasonal specials change weekly.
        </p>
      </section>

      {/* ══════════════════════════════════════════
          ABOUT / ATMOSPHERE
      ══════════════════════════════════════════ */}
      <section
        id="about"
        ref={about.ref}
        style={{
          borderTop: `1px solid ${C.rule}`,
          padding: "8rem clamp(1.5rem, 6vw, 5rem)",
          background: `linear-gradient(180deg, ${C.bgDeep} 0%, ${C.bg} 100%)`,
        }}
      >
        <div
          className="about-grid"
          style={{
            maxWidth: "1150px", margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "6rem", alignItems: "center",
          }}
        >
          {/* Left — pull quote + image */}
          <div style={{ ...fade(about.on, 0) }}>
            {/* Vertical rule + quote */}
            <div style={{ display: "flex", gap: "1.75rem", marginBottom: "3.5rem" }}>
              <div style={{
                width: "1px", alignSelf: "stretch",
                background: `linear-gradient(to bottom, ${C.gold}, transparent)`,
                flexShrink: 0,
              }} />
              <blockquote style={{
                fontFamily: playfair.style.fontFamily,
                fontStyle: "italic", fontWeight: 400,
                fontSize: "clamp(1.45rem, 2.8vw, 2rem)",
                lineHeight: 1.5, letterSpacing: "-0.01em",
                color: C.text,
              }}>
                "There's a specific quality of silence at 5am. Not empty —
                dense with potential."
              </blockquote>
            </div>

            {/* Attribution */}
            <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", marginBottom: "3rem" }}>
              <div style={{ width: "22px", height: "1px", background: C.gold }} />
              <span style={{
                fontSize: "0.65rem", letterSpacing: "0.25em",
                textTransform: "uppercase", color: C.gold, fontWeight: 500,
              }}>
                The founding idea
              </span>
            </div>

            {/* Atmospheric photo */}
            <div style={{
              position: "relative", borderRadius: "4px", overflow: "hidden",
              border: `1px solid ${C.goldBorder}`,
              aspectRatio: "4 / 3",
            }}>
              <Image
                src="/dusk-atmosphere.png"
                alt="Dusk & Grind interior at 5am — amber light, dark wood, a single ceramic cup"
                fill
                style={{ objectFit: "cover", opacity: 0.8 }}
              />
              {/* Vignette overlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: `linear-gradient(
                  135deg,
                  rgba(6,8,13,0.45) 0%,
                  transparent 60%,
                  rgba(6,8,13,0.35) 100%
                )`,
              }} />
            </div>
          </div>

          {/* Right — prose */}
          <div style={{ ...fade(about.on, 220) }}>
            <Eyebrow style={{ marginBottom: "2rem" }}>About the space</Eyebrow>

            {[
              {
                weight: 400,
                color: "#9aacbf",
                text: "Dusk & Grind was built inside that silence. We opened for the freelancers pulling all-nighters in reverse, the writers who think better before the world has opinions, the early-shift workers who deserve somewhere real to land.",
              },
              {
                weight: 300,
                color: C.textSub,
                text: "Most coffee shops open when the city does. We don't. The hours before 9am are some of the most valuable of your day — and you deserve a place that honours them, not one that just tolerates you for being early.",
              },
              {
                weight: 300,
                color: C.textSub,
                text: "No ambient playlist curated for a podcast that doesn't exist. No loyalty app. Just good coffee, good light, and the rare luxury of time that belongs entirely to you.",
              },
            ].map((p, i) => (
              <p key={i} style={{
                fontSize: "0.96rem", lineHeight: 1.88,
                color: p.color, fontWeight: p.weight,
                marginBottom: i < 2 ? "1.5rem" : 0,
              }}>
                {p.text}
              </p>
            ))}

            {/* Stat row */}
            <div style={{
              display: "flex", gap: "2.5rem", marginTop: "3rem",
              paddingTop: "2rem", borderTop: `1px solid ${C.rule}`,
            }}>
              {[
                { val: "5am",  label: "Every morning" },
                { val: "3pm",  label: "Close of service" },
                { val: "12+",  label: "Origin coffees" },
              ].map((s) => (
                <div key={s.val}>
                  <div style={{
                    fontFamily: playfair.style.fontFamily,
                    fontStyle: "italic", fontSize: "1.9rem",
                    fontWeight: 700, color: C.gold, lineHeight: 1,
                  }}>
                    {s.val}
                  </div>
                  <div style={{
                    fontSize: "0.67rem", letterSpacing: "0.15em",
                    textTransform: "uppercase", color: C.textMuted,
                    marginTop: "0.35rem",
                  }}>
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FOOTER
      ══════════════════════════════════════════ */}
      <footer
        id="visit"
        ref={footer.ref}
        style={{
          borderTop: `1px solid ${C.goldBorder}`,
          padding: "5rem clamp(1.5rem, 6vw, 5rem) 3rem",
          background: C.bgDeep,
        }}
      >
        <div style={{ ...fade(footer.on), maxWidth: "1150px", margin: "0 auto" }}>
          {/* Grid */}
          <div
            className="footer-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr 1fr",
              gap: "3rem", marginBottom: "4rem",
            }}
          >
            {/* Brand */}
            <div className="footer-brand">
              <div style={{
                fontFamily: playfair.style.fontFamily,
                fontStyle: "italic", fontSize: "1.55rem",
                fontWeight: 700, color: C.gold, marginBottom: "1.1rem",
              }}>
                Dusk &amp; Grind
              </div>
              <p style={{
                fontSize: "0.85rem", color: C.textSub,
                lineHeight: 1.75, fontWeight: 300, maxWidth: "260px",
              }}>
                An artisan coffee house for early risers, creatives, and the
                quietly ambitious. Open before the world asks anything of you.
              </p>
            </div>

            {/* Hours */}
            <FooterColumn heading="Hours">
              {[
                ["Mon – Fri", "5:00 am – 3:00 pm"],
                ["Saturday",  "5:30 am – 2:00 pm"],
                ["Sunday",    "6:00 am – 1:00 pm"],
              ].map(([day, hours]) => (
                <div key={day} style={{ marginBottom: "0.7rem" }}>
                  <div style={{ fontSize: "0.76rem", color: C.textMuted, marginBottom: "0.15rem" }}>{day}</div>
                  <div style={{ fontSize: "0.85rem", color: C.text, fontWeight: 400 }}>{hours}</div>
                </div>
              ))}
            </FooterColumn>

            {/* Address */}
            <FooterColumn heading="Find Us">
              <p style={{ fontSize: "0.85rem", color: C.textSub, lineHeight: 1.8, fontWeight: 300 }}>
                214 Elm Street<br />
                Brooklyn, NY 11201<br /><br />
                (718) 555-0147<br />
                hello@duskandgrind.com
              </p>
            </FooterColumn>

            {/* Instagram */}
            <FooterColumn heading="Stay Close">
              <FooterLink href="https://instagram.com/duskandgrind">
                @duskandgrind
              </FooterLink>
              <p style={{
                fontSize: "0.78rem", color: C.textMuted,
                marginTop: "0.6rem", lineHeight: 1.65,
              }}>
                Daily specials, seasonal<br />drinks, and slow mornings.
              </p>
            </FooterColumn>
          </div>

          {/* Bottom bar */}
          <div style={{
            paddingTop: "2rem", borderTop: `1px solid ${C.rule}`,
            display: "flex", justifyContent: "space-between", alignItems: "center",
            flexWrap: "wrap", gap: "0.75rem",
          }}>
            <span style={{ fontSize: "0.7rem", color: C.textMuted, letterSpacing: "0.04em" }}>
              © 2024 Dusk &amp; Grind, LLC. All rights reserved.
            </span>
            <span style={{
              fontSize: "0.7rem", color: "rgba(200,146,47,0.28)",
              letterSpacing: "0.12em", textTransform: "uppercase",
              fontFamily: playfair.style.fontFamily, fontStyle: "italic",
            }}>
              Open early. Think clearly.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── Small shared components ─────────────────────────────────────────────────

function Eyebrow({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "0.9rem", ...style,
    }}>
      <div style={{ width: "22px", height: "1px", background: C.gold, flexShrink: 0 }} />
      <span style={{
        fontSize: "0.64rem", letterSpacing: "0.3em",
        textTransform: "uppercase", color: C.gold, fontWeight: 500,
      }}>
        {children}
      </span>
    </div>
  );
}

function FooterColumn({ heading, children }: { heading: string; children: React.ReactNode }) {
  return (
    <div>
      <div style={{
        fontSize: "0.62rem", letterSpacing: "0.28em",
        textTransform: "uppercase", color: C.gold,
        marginBottom: "1.4rem", fontWeight: 500,
      }}>
        {heading}
      </div>
      {children}
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-block",
        fontSize: "0.87rem",
        color: hov ? C.gold : C.textSub,
        transition: "color 0.25s",
      }}
    >
      {children}
    </a>
  );
}

function CtaLink({
  href, children, visible, delay,
}: {
  href: string; children: React.ReactNode; visible: boolean; delay: number;
}) {
  const [hov, setHov] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        display: "inline-flex", alignItems: "center", gap: hov ? "1.1rem" : "0.65rem",
        fontSize: "0.74rem", letterSpacing: "0.22em",
        textTransform: "uppercase", fontWeight: 500,
        color: C.gold, paddingBottom: "0.35rem",
        borderBottom: `1px solid ${hov ? C.gold : "rgba(200,146,47,0.32)"}`,
        transition: "gap 0.3s, border-color 0.3s",
        ...fade(visible, delay),
      }}
    >
      {children}
    </a>
  );
}
