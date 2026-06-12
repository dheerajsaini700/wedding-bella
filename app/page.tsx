"use client";

// ─────────────────────────────────────────────────────────────────────────────
// THE WEDDING BELLA — app/page.tsx
// Round 5: Social integrations — WhatsApp enquiry, Instagram footer
// Palette (all dark):
//   #1A0108  maroonDeep   — page base, footer
//   #2C0209  maroonDark   — hero depth gradient
//   #4A0410  maroon       — hero gradient top, about section
//   #5A0A18  maroonRich   — standard service cards (elevated surface)
//   #6B1526  maroonBright — featured card / hover surfaces
//   #C9A84C  gold         — all accents, CTAs, rules, labels
//   #F8F7F4  text         — all body text (off-white)
// ─────────────────────────────────────────────────────────────────────────────

import { motion, Variants } from "motion/react";

// ─── DESIGN TOKENS ───────────────────────────────────────────────────────────

const C = {
  pageBase:      "#1A0108",   // deepest — page root background
  maroonDark:    "#2C0209",   // hero gradient depth / footer
  maroon:        "#4A0410",   // hero gradient top / about bg
  maroonRich:    "#5A0A18",   // standard cards — elevated surface
  maroonBright:  "#6B1526",   // featured card / hover lift
  gold:          "#C9A84C",   // champagne accent — CTAs, labels, rules
  goldHover:     "#E2BE68",   // gold on hover
  text:          "#F8F7F4",   // primary off-white text
} as const;

// ─── SHARED MOTION CONFIG ────────────────────────────────────────────────────

const scrollFade = {
  initial:     { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport:    { once: true, margin: "-100px" } as const,
  transition:  { duration: 0.7, ease: "easeOut" as const },
};

// ─── HERO VARIANTS ───────────────────────────────────────────────────────────

const heroContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.3 },
  },
};

const heroWord: Variants = {
  hidden:  { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

const heroFade: Variants = {
  hidden:  { opacity: 0, y: 12 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut", delay },
  }),
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function WordReveal({ text, italic = false }: { text: string; italic?: boolean }) {
  return (
    <motion.span
      className={`inline-flex flex-wrap justify-center gap-x-[0.28em] ${italic ? "italic" : ""}`}
      variants={heroContainer}
      initial="hidden"
      animate="visible"
    >
      {text.split(" ").map((word, i) => (
        <motion.span key={i} variants={heroWord} className="inline-block">
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

// ─── NAVIGATION ──────────────────────────────────────────────────────────────

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="mx-auto flex items-center justify-between px-8 py-6 md:px-16">
        <a
          href="/"
          className="font-['Cormorant_Garamond'] text-[13px] font-light tracking-[0.35em] uppercase"
          style={{ color: C.text }}
        >
          The Wedding Bella
        </a>

        <ul className="hidden md:flex items-center gap-10">
          {["Work", "Services", "About", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="font-['Inter'] text-[11px] font-light tracking-[0.2em] uppercase transition-colors"
                style={{ color: `${C.text}70` }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = C.text)
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = `${C.text}70`)
                }
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 font-['Inter'] text-[11px] font-light tracking-[0.15em] uppercase transition-colors"
          style={{ border: `1px solid ${C.text}25`, color: `${C.text}80` }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor = `${C.gold}60`;
            (e.currentTarget as HTMLAnchorElement).style.color = C.gold;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor = `${C.text}25`;
            (e.currentTarget as HTMLAnchorElement).style.color = `${C.text}80`;
          }}
        >
          Book a Date
        </a>
      </nav>
    </header>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero() {
  // 3 words line 1 + 4 words line 2 = 7 words × 0.08s + 0.3 delay + 0.55 duration ≈ 1.41s
  const postDelay = 0.3 + 7 * 0.08 + 0.55;

  return (
    <section
      id="hero"
      className="relative h-screen w-full overflow-hidden"
      style={{ backgroundColor: C.maroonDark }}
    >
      {/* ── Layer 1: Video ────────────────────────────────────────────────────
          absolute so it sits behind all overlay layers.
          object-cover fills the viewport at any aspect ratio.
          pointer-events-none prevents accidental interaction. */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        src="/hero.mp4"
      />

      {/* ── Layer 2: Maroon colour tint ───────────────────────────────────────
          Semi-transparent maroon wash pulls the video into the site palette
          so the footage doesn't fight the off-white text or gold accents. */}
      <div
        className="absolute inset-0"
        style={{ backgroundColor: `${C.maroon}80` }}
      />

      {/* ── Layer 3: Black/40 darkness overlay ───────────────────────────────
          Guarantees headline contrast regardless of what the video shows. */}
      <div className="absolute inset-0 bg-black/40" />

      {/* ── Layer 4: Radial vignette ──────────────────────────────────────────
          Darkens the corners to keep the eye centred on the headline. */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <motion.p
          className="mb-8 font-['Inter'] text-[10px] font-light tracking-[0.5em] uppercase"
          style={{ color: `${C.text}55` }}
          variants={heroFade}
          initial="hidden"
          animate="visible"
          custom={0}
        >
          Luxury Wedding Cinematography
        </motion.p>

        <h1
          className="font-['Cormorant_Garamond'] font-light leading-[1.08] tracking-[-0.01em] max-w-[18ch]"
          style={{ fontSize: "clamp(2.8rem, 7vw, 6.5rem)", color: C.text }}
        >
          <WordReveal text="Where Life Begins" />
          <br />
          <WordReveal text="And Love Never Ends" italic />
        </h1>

        <motion.div
          className="mt-10 mb-10 h-px w-12"
          style={{ backgroundColor: C.gold }}
          variants={heroFade}
          initial="hidden"
          animate="visible"
          custom={postDelay}
        />

        <motion.a
          href="#services"
          className="inline-flex items-center gap-3 px-8 py-3.5 font-['Inter'] text-[11px] font-light tracking-[0.25em] uppercase"
          style={{ border: `1px solid ${C.gold}60`, color: C.gold }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor = C.gold;
            (e.currentTarget as HTMLAnchorElement).style.color = C.goldHover;
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.borderColor = `${C.gold}60`;
            (e.currentTarget as HTMLAnchorElement).style.color = C.gold;
          }}
          variants={heroFade}
          initial="hidden"
          animate="visible"
          custom={postDelay + 0.1}
          whileHover={{
            scale: 1.04,
            transition: { duration: 0.25, ease: "easeOut" },
          }}
          whileTap={{ scale: 0.98 }}
        >
          View Collections <span>→</span>
        </motion.a>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span
          className="font-['Inter'] text-[9px] tracking-[0.35em] uppercase"
          style={{ color: `${C.text}35` }}
        >
          Scroll
        </span>
        <div
          className="h-8 w-px"
          style={{ background: `linear-gradient(to bottom, ${C.text}35, transparent)` }}
        />
      </div>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────

function About() {
  return (
    <section
      id="about"
      className="px-8 py-32 md:px-16 md:py-44"
      style={{ backgroundColor: C.maroon }}
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="grid grid-cols-1 gap-16 md:grid-cols-[1fr_2fr] md:gap-24 items-start"
          {...scrollFade}
        >
          {/* Left — label column */}
          <div className="pt-2">
            <div className="flex items-center gap-4">
              <div className="h-px w-8" style={{ backgroundColor: C.gold }} />
              <span
                className="font-['Inter'] text-[10px] font-light tracking-[0.4em] uppercase"
                style={{ color: C.gold }}
              >
                Our Philosophy
              </span>
            </div>

            {/* Ghost numeral — white/8 on dark bg reads perfectly */}
            <p
              className="mt-10 font-['Cormorant_Garamond'] text-[7rem] font-light leading-none select-none"
              style={{ color: `${C.text}08` }}
              aria-hidden="true"
            >
              01
            </p>
          </div>

          {/* Right — content column */}
          <div>
            <blockquote>
              <p
                className="font-['Cormorant_Garamond'] font-light leading-[1.25] tracking-[-0.01em]"
                style={{ fontSize: "clamp(1.75rem, 3.5vw, 3rem)", color: C.text }}
              >
                "From the first spark of an idea to the last detail of your
                special day, our passion lies in crafting experiences that feel
                effortless yet{" "}
                <em className="italic" style={{ color: C.gold }}>
                  extraordinary.
                </em>
                "
              </p>
            </blockquote>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              <p
                className="font-['Inter'] text-[14px] font-light leading-[1.85]"
                style={{ color: `${C.text}70` }}
              >
                We are storytellers first. Every couple carries a story that
                deserves to be told with integrity, beauty, and truth — captured
                not just in moments, but in the feeling between them.
              </p>
              <p
                className="font-['Inter'] text-[14px] font-light leading-[1.85]"
                style={{ color: `${C.text}70` }}
              >
                Our films are crafted with the same care you pour into your day.
                We work quietly in the background so that what you remember is
                love — not a camera.
              </p>
            </div>

            <div className="mt-12 flex items-center gap-6">
              <div className="h-px flex-1" style={{ backgroundColor: `${C.text}15` }} />
              <a
                href="#"
                className="font-['Inter'] text-[11px] font-light tracking-[0.25em] uppercase whitespace-nowrap transition-colors"
                style={{ color: `${C.text}45` }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = C.gold)
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = `${C.text}45`)
                }
              >
                Our Story →
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── SERVICES ─────────────────────────────────────────────────────────────────

interface Package {
  name: string;
  price: string;
  unit: string;
  description: string;
  inclusions: string[];
  featured?: boolean;
}

const packages: Package[] = [
  {
    name: "Traditional",
    price: "₹5K",
    unit: "/ day",
    description:
      "Timeless documentation of your ceremony and reception. Clean, dignified, and beautifully composed.",
    inclusions: [
      "Full ceremony coverage",
      "Edited highlight reel",
      "Digital delivery",
      "One cinematographer",
    ],
  },
  {
    name: "Candid",
    price: "₹10K",
    unit: "/ day",
    description:
      "Unscripted, authentic moments as they unfold. Emotion-first storytelling that feels alive and real.",
    inclusions: [
      "Ceremony & reception",
      "Cinematic highlight film",
      "Full-day raw footage",
      "Two cinematographers",
    ],
    featured: true,
  },
  {
    name: "Cinematic",
    price: "₹15K",
    unit: "/ day",
    description:
      "A full-length feature film of your wedding day. The most immersive, editorial experience we offer.",
    inclusions: [
      "Pre-wedding & ceremony",
      "Full-length film + highlight",
      "Drone aerial coverage",
      "Dedicated creative director",
    ],
  },
];

function ServiceCard({ pkg, index }: { pkg: Package; index: number }) {
  const isFeatured = !!pkg.featured;

  // Non-featured: maroonRich (#5A0A18) with a white/10 border
  // Featured:     maroonBright (#6B1526) — visibly elevated, gold-tinted glow on hover
  const cardBg     = isFeatured ? C.maroonBright : C.maroonRich;
  const cardBorder = isFeatured ? "none" : `1px solid rgba(248,247,244,0.10)`;

  // Glow colour: warm gold tint for featured, neutral white for standard
  const hoverShadow = isFeatured
    ? "0 24px 48px -8px rgba(201,168,76,0.18), 0 8px 24px -4px rgba(0,0,0,0.45)"
    : "0 24px 48px -8px rgba(248,247,244,0.06), 0 8px 24px -4px rgba(0,0,0,0.45)";
  const restShadow  = "0 4px 16px -4px rgba(0,0,0,0.35)";

  return (
    <motion.article
      className="relative flex flex-col justify-between"
      style={{
        backgroundColor: cardBg,
        border: cardBorder,
        color: C.text,
        padding: "clamp(2.5rem, 4vw, 4rem)",   // generous, editorial breathing room
        boxShadow: restShadow,
      }}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, ease: "easeOut" as const, delay: index * 0.1 }}
      whileHover={{
        y: -8,
        boxShadow: hoverShadow,
        transition: { duration: 0.3, ease: "easeOut" },
      }}
    >
      {/* Featured badge */}
      {isFeatured && (
        <div className="absolute top-8 right-8">
          <span
            className="font-['Inter'] text-[9px] font-light tracking-[0.35em] uppercase"
            style={{ color: C.gold }}
          >
            Most Popular
          </span>
        </div>
      )}

      <div>
        {/* Package label */}
        <p
          className="font-['Inter'] text-[10px] font-light tracking-[0.4em] uppercase"
          style={{ color: C.gold }}
        >
          {pkg.name}
        </p>

        {/* Price */}
        <div className="mt-6 flex items-baseline gap-2">
          <span
            className="font-['Cormorant_Garamond'] text-[3.5rem] font-light leading-none tracking-tight"
            style={{ color: C.text }}
          >
            {pkg.price}
          </span>
          <span
            className="font-['Inter'] text-[12px] font-light"
            style={{ color: `${C.text}50` }}
          >
            {pkg.unit}
          </span>
        </div>

        {/* Divider */}
        <div className="mt-8 h-px" style={{ backgroundColor: `${C.text}12` }} />

        {/* Description — more line-height and top spacing for an airy feel */}
        <p
          className="mt-8 font-['Inter'] text-[14px] font-light leading-[1.9]"
          style={{ color: `${C.text}65` }}
        >
          {pkg.description}
        </p>

        {/* Inclusions — wider row spacing */}
        <ul className="mt-10 space-y-4">
          {pkg.inclusions.map((item) => (
            <li
              key={item}
              className="flex items-center gap-4 font-['Inter'] text-[13px] font-light"
              style={{ color: `${C.text}70` }}
            >
              <span style={{ color: C.gold }} className="shrink-0 text-[10px]">—</span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* CTA — WhatsApp deep-link, opens new tab, all motion preserved */}
      <div className="mt-14">
        <motion.a
          href="https://wa.me/917976721981?text=Hi%20The%20Wedding%20Bella,%20I%20would%20like%20to%20know%20more%20about%20your%20wedding%20packages!"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-2 py-4 font-['Inter'] text-[11px] font-light tracking-[0.2em] uppercase"
          style={
            isFeatured
              ? { backgroundColor: C.gold, color: C.maroonDark }
              : { border: `1px solid ${C.text}20`, color: `${C.text}60` }
          }
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            if (isFeatured) {
              el.style.backgroundColor = C.goldHover;
            } else {
              el.style.borderColor = C.gold;
              el.style.color = C.gold;
            }
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLAnchorElement;
            if (isFeatured) {
              el.style.backgroundColor = C.gold;
            } else {
              el.style.borderColor = `${C.text}20`;
              el.style.color = `${C.text}60`;
            }
          }}
          whileHover={{
            scale: 1.03,
            transition: { duration: 0.2, ease: "easeOut" },
          }}
          whileTap={{ scale: 0.97 }}
        >
          Enquire on WhatsApp →
        </motion.a>
      </div>
    </motion.article>
  );
}

function Services() {
  return (
    <section
      id="services"
      className="px-8 pb-36 md:px-16 md:pb-44"
      style={{ backgroundColor: C.pageBase }}
    >
      {/* Top gradient bleed from About's maroon into pageBase */}
      <div
        className="h-24 w-full"
        style={{
          background: `linear-gradient(to bottom, ${C.maroon}, ${C.pageBase})`,
        }}
      />

      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <motion.div
          className="mb-16 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          {...scrollFade}
        >
          <div>
            <div className="flex items-center gap-4 mb-5">
              <div className="h-px w-8" style={{ backgroundColor: C.gold }} />
              <span
                className="font-['Inter'] text-[10px] font-light tracking-[0.4em] uppercase"
                style={{ color: C.gold }}
              >
                Packages
              </span>
            </div>
            <h2
              className="font-['Cormorant_Garamond'] font-light leading-[1.1] tracking-[-0.01em]"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)", color: C.text }}
            >
              Choose Your
              <br />
              <em className="italic" style={{ color: C.gold }}>
                Experience
              </em>
            </h2>
          </div>

          <p
            className="max-w-xs font-['Inter'] text-[13px] font-light leading-[1.85] md:text-right"
            style={{ color: `${C.text}50` }}
          >
            Each package is tailored to celebrate what makes your day yours.
            All prices are per day of coverage.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {packages.map((pkg, i) => (
            <ServiceCard key={pkg.name} pkg={pkg} index={i} />
          ))}
        </div>

        <p
          className="mt-8 text-center font-['Inter'] text-[11px] font-light tracking-[0.05em]"
          style={{ color: `${C.text}30` }}
        >
          Custom multi-day packages available upon request.
        </p>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer
      style={{ backgroundColor: C.maroonDark }}
    >
      {/* ── Brand centrepiece ───────────────────────────────────────────────── */}
      <motion.div
        className="flex flex-col items-center px-8 pt-24 pb-16 text-center md:pt-32 md:pb-20"
        {...scrollFade}
      >
        {/* Eyebrow rule */}
        <div className="flex items-center gap-5 mb-10">
          <div className="h-px w-12" style={{ backgroundColor: `${C.gold}50` }} />
          <span
            className="font-['Inter'] text-[10px] font-light tracking-[0.45em] uppercase"
            style={{ color: `${C.gold}80` }}
          >
            The Wedding Bella
          </span>
          <div className="h-px w-12" style={{ backgroundColor: `${C.gold}50` }} />
        </div>

        {/* Brand quote — display type, full editorial weight */}
        <p
          className="font-['Cormorant_Garamond'] font-light leading-[1.15] tracking-[-0.01em] max-w-[20ch]"
          style={{
            fontSize: "clamp(2rem, 5vw, 4rem)",
            color: C.text,
          }}
        >
          Where Life Begins
          <br />
          <em className="italic" style={{ color: C.gold }}>
            And Love Never Ends
          </em>
        </p>

        {/* Gold rule */}
        <div className="mt-12 mb-12 h-px w-16" style={{ backgroundColor: `${C.gold}40` }} />

        {/* Instagram CTA link */}
        <a
          href="https://www.instagram.com/the_wedding_bella?igsh=em50Nzl6ejFhaGk1"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex flex-col items-center gap-2 transition-opacity duration-300"
          style={{ color: `${C.text}55` }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLAnchorElement).style.color = C.text)
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLAnchorElement).style.color = `${C.text}55`)
          }
        >
          {/* Instagram wordmark-style label */}
          <span className="font-['Inter'] text-[11px] font-light tracking-[0.3em] uppercase">
            Follow our journey on Instagram
          </span>
          {/* Animated underline */}
          <span
            className="h-px w-0 group-hover:w-full transition-all duration-500"
            style={{ backgroundColor: C.gold }}
          />
        </a>
      </motion.div>

      {/* ── Bottom bar ──────────────────────────────────────────────────────── */}
      <div
        className="border-t px-8 py-8 md:px-16"
        style={{ borderColor: `${C.text}08` }}
      >
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
          <p
            className="font-['Inter'] text-[10px] font-light tracking-[0.15em]"
            style={{ color: `${C.text}25` }}
          >
            © {new Date().getFullYear()} The Wedding Bella · All Rights Reserved
          </p>

          <div className="flex items-center gap-8">
            {[
              { label: "Instagram", href: "https://www.instagram.com/the_wedding_bella?igsh=em50Nzl6ejFhaGk1" },
              { label: "Pinterest", href: "#" },
              { label: "Vimeo",     href: "#" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="font-['Inter'] text-[10px] font-light tracking-[0.2em] uppercase transition-colors"
                style={{ color: `${C.text}28` }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = C.gold)
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = `${C.text}28`)
                }
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── PAGE ROOT ────────────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      {/*
        layout.tsx <head> — Google Fonts:
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=Inter:wght@300;400&display=swap"
          rel="stylesheet"
        />

        globals.css — set body background to match:
          body { background-color: #1A0108; }

        npm install motion  (if not already installed)
      */}
      <Nav />
      <main>
        <Hero />
        <About />
        <Services />
      </main>
      <Footer />
    </>
  );
}
