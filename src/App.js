import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X, Sparkles, Mail, Github, ExternalLink } from "lucide-react";

// --- Petit utilitaire: détecter quand un élément entre dans l'écran (pour animer au scroll)
function useInViewOnce(options = { rootMargin: "-10% 0px" }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setInView(true);
            obs.disconnect();
            break;
          }
        }
      },
      options
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [options]);

  return [ref, inView];
}

const pages = [
  { id: "accueil", label: "Accueil" },
  { id: "projets", label: "Projets" },
  { id: "contact", label: "Contact" },
];

const cardData = [
  {
    title: "Carte interactive",
    desc: "Effet au survol + micro-animations.",
    tag: "UI",
  },
  {
    title: "Animation au scroll",
    desc: "Un bloc apparaît quand tu descends.",
    tag: "Motion",
  },
  {
    title: "Transitions de page",
    desc: "Changement fluide entre sections.",
    tag: "UX",
  },
];

function Pill({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

function PrimaryButton({ children, onClick }) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-black shadow-sm shadow-black/20"
    >
      {children}
      <motion.span
        className="inline-flex"
        initial={false}
        animate={{ x: 0 }}
      >
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </motion.span>
    </motion.button>
  );
}

function GhostButton({ children, onClick }) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white shadow-sm shadow-black/20"
    >
      {children}
    </motion.button>
  );
}

function SectionTitle({ eyebrow, title, desc }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="mb-3 flex justify-center">
        <Pill>
          <Sparkles className="mr-2 h-3.5 w-3.5" /> {eyebrow}
        </Pill>
      </div>
      <h2 className="text-balance text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {title}
      </h2>
      <p className="mt-3 text-pretty text-sm leading-relaxed text-white/70 sm:text-base">
        {desc}
      </p>
    </div>
  );
}

function ProjectCard({ title, desc, tag }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-5 shadow-sm shadow-black/30"
    >
      <div className="absolute inset-0 opacity-0 transition-opacity duration-300 hover:opacity-100">
        <div className="absolute -left-24 -top-24 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
      </div>

      <div className="relative">
        <div className="mb-3 flex items-center justify-between">
          <Pill>{tag}</Pill>
          <ExternalLink className="h-4 w-4 text-white/50" />
        </div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/70">{desc}</p>

        <div className="mt-4 flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-2xl bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/15"
          >
            Voir
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-2xl border border-white/15 bg-transparent px-3 py-2 text-xs font-semibold text-white/90 hover:bg-white/5"
          >
            Détails
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

function ScrollReveal({ children, delay = 0 }) {
  const reduce = useReducedMotion();
  const [ref, inView] = useInViewOnce();

  const variants = useMemo(
    () => ({
      hidden: { opacity: 0, y: reduce ? 0 : 18 },
      show: { opacity: 1, y: 0, transition: { duration: 0.55, delay } },
    }),
    [delay, reduce]
  );

  return (
    <motion.div ref={ref} initial="hidden" animate={inView ? "show" : "hidden"} variants={variants}>
      {children}
    </motion.div>
  );
}

function HomePage({ goProjects }) {
  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-sm shadow-black/30 sm:p-10">
        <div className="absolute inset-0">
          <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-32 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />
        </div>

        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white text-black">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <div className="text-sm font-semibold text-white">Démo — Site moderne</div>
                <div className="text-xs text-white/60">React + animations</div>
              </div>
            </div>
            <Pill>100% code</Pill>
          </div>

          <h1 className="mt-8 text-balance text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Un mini-site avec des animations, des boutons réactifs, et des transitions.
          </h1>
          <p className="mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-white/70 sm:text-base">
            Ici, tu vois une version "démo" : on peut ensuite personnaliser les pages, les couleurs, les sections,
            et surtout: ajouter tes contenus.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <PrimaryButton onClick={goProjects}>Voir les projets</PrimaryButton>
            <GhostButton onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}>
              Descendre <ChevronDown className="h-4 w-4" />
            </GhostButton>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {cardData.map((c) => (
              <ProjectCard key={c.title} {...c} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6">
        <ScrollReveal>
          <SectionTitle
            eyebrow="Animation au scroll"
            title="Ce bloc apparaît quand tu arrives ici"
            desc="Ça sert pour donner un effet vivant: sections qui arrivent doucement, titres qui se révèlent, etc."
          />
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <div className="mx-auto grid max-w-4xl gap-4 rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <h3 className="text-lg font-semibold text-white">Boutons qui réagissent</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                Au survol, ils montent légèrement. Au clic, ils s"écrasent un peu — ça donne une sensation
                "app" moderne.
              </p>
            </div>
            <div className="flex items-center justify-start gap-3 sm:justify-end">
              <PrimaryButton onClick={() => alert("Clique ! (Tu pourras remplacer ça par une vraie action)")}>Tester</PrimaryButton>
              <GhostButton onClick={() => alert("Hello 👋")}>Autre</GhostButton>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}

function ProjectsPage() {
  const projects = [
    { title: "Landing page", desc: "Une page d'accueil stylée avec sections.", tag: "Starter" },
    { title: "Portfolio", desc: "Galerie de projets + page détail.", tag: "Créatif" },
    { title: "Contact", desc: "Formulaire et liens sociaux.", tag: "Essentiel" },
    { title: "Animations", desc: "Survol, scroll, transitions.", tag: "Motion" },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <SectionTitle
        eyebrow="Projets"
        title="Des blocs réutilisables"
        desc="Dans un site moderne, tu fais des 'briques' (cartes, boutons, sections) et tu les réutilises partout."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {projects.map((p, i) => (
          <ScrollReveal key={p.title} delay={i * 0.04}>
            <ProjectCard {...p} />
          </ScrollReveal>
        ))}
      </div>

      <div className="mt-10 mx-auto max-w-4xl rounded-[2rem] border border-white/10 bg-white/5 p-6 sm:p-8">
        <h3 className="text-lg font-semibold text-white">Et après ?</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/70">
          On peut faire une vraie navigation (plusieurs pages), ajouter des images, et brancher un formulaire.
          Le but: que tu avances sans te perdre.
        </p>
      </div>
    </div>
  );
}

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6">
      <SectionTitle
        eyebrow="Contact"
        title="Un mini formulaire (démo)"
        desc="Pour l’instant il ne 's’envoie' pas vraiment: il affiche juste un message. Après, on le branchera." 
      />

      <div className="mt-10 mx-auto max-w-xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-sm shadow-black/30">
        <div className="p-6 sm:p-8">
          <label className="text-xs font-semibold text-white/80">Ton email</label>
          <input
            className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/25"
            placeholder="ex: gael@email.com"
          />

          <label className="mt-4 block text-xs font-semibold text-white/80">Ton message</label>
          <textarea
            className="mt-2 w-full min-h-[120px] rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/25"
            placeholder="Dis-moi ce que tu veux comme site…"
          />

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <PrimaryButton onClick={() => setSent(true)}>
              Envoyer <Mail className="h-4 w-4" />
            </PrimaryButton>
            <GhostButton onClick={() => setSent(false)}>Réinitialiser</GhostButton>
          </div>

          <AnimatePresence>
            {sent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/80"
              >
                Message "envoyé" ✅ (démo)
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-between border-t border-white/10 px-6 py-4 text-xs text-white/60 sm:px-8">
          <span className="inline-flex items-center gap-2">
            <Github className="h-4 w-4" />
            Liens / réseaux (démo)
          </span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </div>
    </div>
  );
}

export default function DemoModernSite() {
  const [page, setPage] = useState("accueil");
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduce = useReducedMotion();

  const pageComponent = {
    accueil: <HomePage goProjects={() => setPage("projets")} />,
    projets: <ProjectsPage />,
    contact: <ContactPage />,
  }[page];

  const pageVariants = {
    initial: { opacity: 0, y: reduce ? 0 : 10 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.35 } },
    exit: { opacity: 0, y: reduce ? 0 : -10, transition: { duration: 0.25 } },
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Fond "moderne" */}
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_15%,rgba(255,255,255,0.10),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.08),transparent_45%),radial-gradient(circle_at_50%_85%,rgba(255,255,255,0.06),transparent_45%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(0,0,0,0.85))]" />
      </div>

      {/* Barre du haut */}
      <header className="sticky top-0 z-20 border-b border-white/10 bg-black/40 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <button
            onClick={() => setPage("accueil")}
            className="flex items-center gap-2 rounded-2xl px-2 py-1 text-sm font-semibold text-white/90 hover:text-white"
          >
            <span className="grid h-9 w-9 place-items-center rounded-2xl bg-white text-black">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="hidden sm:block">Mon site</span>
          </button>

          {/* Menu desktop */}
          <nav className="hidden items-center gap-2 sm:flex">
            {pages.map((p) => {
              const active = p.id === page;
              return (
                <button
                  key={p.id}
                  onClick={() => setPage(p.id)}
                  className={
                    "rounded-2xl px-4 py-2 text-sm font-semibold transition " +
                    (active
                      ? "bg-white text-black"
                      : "text-white/80 hover:bg-white/5 hover:text-white")
                  }
                >
                  {p.label}
                </button>
              );
            })}
          </nav>

          {/* Bouton mobile */}
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="sm:hidden inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/5 p-2"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Menu mobile */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="sm:hidden overflow-hidden border-t border-white/10"
            >
              <div className="mx-auto max-w-6xl px-4 py-3">
                <div className="grid gap-2">
                  {pages.map((p) => {
                    const active = p.id === page;
                    return (
                      <button
                        key={p.id}
                        onClick={() => {
                          setPage(p.id);
                          setMobileOpen(false);
                        }}
                        className={
                          "w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold transition " +
                          (active
                            ? "bg-white text-black"
                            : "text-white/80 hover:bg-white/5 hover:text-white")
                        }
                      >
                        {p.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Contenu avec transition de page */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div key={page} variants={pageVariants} initial="initial" animate="animate" exit="exit">
            {pageComponent}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-black/30">
        <div className="mx-auto max-w-6xl px-4 py-8 text-xs text-white/60 sm:px-6">
          Démo pédagogique — ensuite on remplace tout par ton contenu.
        </div>
      </footer>
    </div>
  );
}
