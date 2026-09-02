import {
  ArrowRight,
  Box,
  Layers,
  Network,
  Users,
} from "lucide-react";
import { BtnLime, BtnOutline, BtnPrimary } from "@/components/site/Buttons";

const FEATURES = [
  { n: "01", title: "Systems Integration", body: "Align structural, mechanical and envelope decisions early." },
  { n: "02", title: "Product Intelligence", body: "Match the right products to performance targets and budgets." },
  { n: "03", title: "Project Coordination", body: "Keep teams, data and decisions connected throughout the build." },
  { n: "04", title: "Outcome Focus", body: "Deliver measurable performance, not just completed drawings." },
];

const APPROACH = [
  {
    n: "01",
    title: "Understand",
    body: "We map the full project context — performance targets, constraints, stakeholders and existing systems — before any solution is proposed.",
  },
  {
    n: "02",
    title: "Optimise",
    body: "We evaluate system combinations and product pathways against cost, timeline and performance criteria to identify the strongest configuration.",
  },
  {
    n: "03",
    title: "Deliver",
    body: "We coordinate the right people, products and information so the chosen solution is executed with precision on site.",
  },
  {
    n: "04",
    title: "Measure",
    body: "We keep performance targets visible from concept through construction, so intent survives the build process.",
  },
];

const OPTIONS = [
  {
    src: "/images/option-a.jpg",
    label: "Option A",
    title: "Integrated Core",
    body: "Balanced performance across structure, envelope and MEP for mid-scale projects.",
  },
  {
    src: "/images/option-b.jpg",
    label: "Option B",
    title: "High-Performance",
    body: "Advanced configuration for projects with ambitious energy and comfort targets.",
  },
  {
    src: "/images/option-c.jpg",
    label: "Option C",
    title: "Adaptive",
    body: "A flexible modular approach designed for phased delivery and future expansion.",
  },
];

const ISOS = [
  { src: "/images/iso-a.jpg", alt: "Integrated building systems drawing" },
  { src: "/images/iso-b.jpg", alt: "Core and plant systems drawing", featured: true },
  { src: "/images/iso-a.jpg", alt: "Vertical systems drawing", className: "scale-x-[-1]" },
];

const PARTNERS = [
  { title: "Manufacturers & product partners", body: "Specified systems, tested assemblies and supply-chain intelligence." },
  { title: "Architects & engineers", body: "Early coordination so drawings, details and performance stay aligned." },
  { title: "Builders & trades", body: "Clear interfaces, sequencing and product decisions that hold on site." },
  { title: "Owners & developers", body: "A single path from ambition to a building that actually performs." },
];

const STEPS = [
  { n: "01", title: "Discovery & Framing", body: "We define performance targets, constraints and success criteria with the core team." },
  { n: "02", title: "System Mapping", body: "We model the key interfaces and identify the highest-leverage decision points." },
  { n: "03", title: "Solution Development", body: "We develop and stress-test the preferred configuration against real project conditions." },
  { n: "04", title: "Coordinated Delivery", body: "We support the team through procurement and construction to protect the outcome." },
];

export function HomePage() {
  return (
    <main>
      <Hero />
      <Decisions />
      <Approach />
      <Intelligence />
      <Systems />
      <Options />
      <FilterStrip />
      <Partners />
      <Collaboration />
      <Practice />
      <About />
      <FinalCta />
    </main>
  );
}

function Hero() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 pb-16 pt-10 md:px-10 md:pb-20 md:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
        <div>
          <p className="label-kicker mb-5">High-performance buildings</p>
          <h1 className="text-display text-[42px] md:text-[58px] lg:text-[64px]">
            Building performance
            <br />
            from the ground up.
          </h1>
          <p className="mt-6 max-w-[420px] text-[16px] leading-[1.65] text-muted text-pretty">
            We bring together high-performance building systems, products and people — creating better
            outcomes through intelligent coordination and project-specific solutions.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BtnPrimary to="/contact">Start a Project</BtnPrimary>
            <BtnOutline to="/#approach">Learn More</BtnOutline>
          </div>
        </div>
        <div className="overflow-hidden bg-paper-2">
          <img
            src="/images/hero.jpg"
            alt="Modern cantilevered house with timber soffit and glass at dusk"
            className="aspect-[5/4] w-full object-cover"
            width={1000}
            height={800}
          />
        </div>
      </div>

      <div className="mt-14 flex items-center justify-center gap-8 md:mt-16 md:gap-16">
        {[Layers, Box, Network, Users].map((Icon, i) => (
          <div
            key={i}
            className="flex size-12 items-center justify-center rounded-full border border-line text-muted md:size-14"
          >
            <Icon className="size-4" strokeWidth={1.4} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Decisions() {
  return (
    <section className="border-t border-line px-5 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-[860px] text-center">
        <p className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">
          A building isn’t one decision. It’s thousands of them.
        </p>
        <p className="mx-auto mt-5 max-w-[540px] text-[15px] leading-[1.65] text-muted text-pretty">
          We coordinate the complex interplay of systems, products and stakeholders so
          high-performance projects move forward with clarity and precision.
        </p>
      </div>
      <div className="mx-auto mt-14 grid max-w-[1240px] gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((f) => (
          <div key={f.n} className="text-center">
            <div className="mx-auto mb-4 flex size-11 items-center justify-center rounded-full border border-line text-[12px] font-medium text-muted">
              {f.n}
            </div>
            <h3 className="text-[14px] font-medium">{f.title}</h3>
            <p className="mt-2 text-[13px] leading-[1.55] text-muted">{f.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="scroll-mt-20 border-t border-line bg-cream">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-[0.9fr_1.3fr] lg:gap-20">
        <div>
          <p className="label-kicker">Our method</p>
          <h2 className="text-display mt-3 text-[34px] md:text-[44px]">The GUS Approach</h2>
          <p className="mt-4 max-w-[380px] text-[15px] leading-[1.65] text-muted">
            A structured process that turns fragmented decisions into coherent, high-performance outcomes.
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-2">
          {APPROACH.map((s) => (
            <div key={s.n} className="border-t border-line pt-5">
              <p className="text-[12px] font-medium tracking-[0.08em] text-muted">{s.n}</p>
              <h3 className="mt-2 text-[17px] font-medium">{s.title}</h3>
              <p className="mt-2 text-[14px] leading-[1.6] text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Intelligence() {
  return (
    <section className="bg-dark text-paper">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-paper/45">
            Technical depth
          </p>
          <h2 className="text-display mt-3 text-[34px] text-paper md:text-[44px]">
            The intelligence behind GUS
          </h2>
          <p className="mt-6 text-[15.5px] leading-[1.7] text-paper/70">
            High-performance buildings are the result of thousands of interconnected decisions. We treat
            every project as a system — mapping relationships between structure, envelope, mechanical
            systems and the people who deliver them.
          </p>
          <p className="mt-4 text-[15.5px] leading-[1.7] text-paper/70">
            Our process surfaces the critical interfaces early, reduces rework, and keeps performance
            targets visible from concept through construction.
          </p>
          <BtnLime to="/contact" className="mt-8">
            Discuss a Project
          </BtnLime>
        </div>
        <div className="overflow-hidden border border-white/10 bg-dark-2">
          <img
            src="/images/iso-a.jpg"
            alt="Isometric technical drawing of building systems"
            className="aspect-[16/10] w-full object-cover opacity-90"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function Systems() {
  return (
    <section id="systems" className="scroll-mt-20 px-5 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[720px] text-center">
        <p className="label-kicker">Project-specific solutions</p>
        <h2 className="text-display mt-3 text-[30px] md:text-[42px]">
          One project. Many possible buildings.
        </h2>
        <p className="mt-4 text-[15px] leading-[1.65] text-muted">
          Different systems. Different products. Different budgets.
          <br />
          One project-specific solution.
        </p>
      </div>
      <div className="mx-auto mt-14 grid max-w-[1100px] items-center gap-6 md:grid-cols-3">
        {ISOS.map((iso) => (
          <div
            key={iso.alt}
            className={
              iso.featured
                ? "border border-ink bg-cream p-4 md:p-5"
                : "border border-transparent p-2"
            }
          >
            <img
              src={iso.src}
              alt={iso.alt}
              className={`aspect-square w-full object-contain ${iso.className ?? ""}`}
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function Options() {
  return (
    <section className="px-5 pb-8 md:px-10">
      <div className="mx-auto grid max-w-[1240px] gap-5 md:grid-cols-3">
        {OPTIONS.map((opt) => (
          <article key={opt.label} className="group border border-line bg-cream">
            <div className="overflow-hidden">
              <img
                src={opt.src}
                alt={`${opt.label} — ${opt.title}`}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
            <div className="flex items-center justify-between border-t border-line px-5 py-4">
              <div>
                <p className="text-[12px] tracking-[0.06em] text-muted">{opt.label}</p>
                <h3 className="mt-0.5 text-[14px] font-medium">{opt.title}</h3>
              </div>
              <ArrowRight className="size-4 text-muted" strokeWidth={1.5} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function FilterStrip() {
  return (
    <section className="mt-8">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {[
          "/images/detail.jpg",
          "/images/interior.jpg",
          "/images/night.jpg",
          "/images/studio.jpg",
        ].map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            className="aspect-[5/4] h-40 w-full object-cover md:h-52"
            loading="lazy"
          />
        ))}
      </div>
      <div className="border-y border-line py-8 text-center">
        <p className="text-[12px] font-medium uppercase tracking-[0.2em] text-muted">
          High performance is the filter
        </p>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-16 md:px-10 md:py-20">
      <p className="label-kicker">Who we work with</p>
      <h2 className="text-display mt-3 max-w-[520px] text-[32px] md:text-[42px]">What we work with</h2>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {PARTNERS.map((p) => (
          <div key={p.title} className="border-t border-line pt-5">
            <h3 className="text-[15px] font-medium leading-snug">{p.title}</h3>
            <p className="mt-3 text-[13.5px] leading-[1.6] text-muted">{p.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Collaboration() {
  return (
    <section className="bg-dark px-5 py-16 text-center text-paper md:py-20">
      <h2 className="text-display text-[28px] uppercase tracking-[0.04em] text-paper md:text-[36px]">
        Collaboration is our infrastructure.
      </h2>
      <p className="mx-auto mt-4 max-w-[480px] text-[15px] leading-[1.65] text-paper/60">
        We connect the right people, products and information to move high-performance projects forward.
      </p>
      <div className="mx-auto mt-12 flex max-w-[720px] flex-wrap items-center justify-center gap-4 md:gap-6">
        <CollabNode label="Systems" />
        <span className="hidden h-px w-10 bg-paper/20 md:block" />
        <span className="px-3 text-[26px] font-semibold tracking-[0.18em] text-lime">GUS</span>
        <span className="hidden h-px w-10 bg-paper/20 md:block" />
        <CollabNode label="People" />
        <span className="hidden h-px w-10 bg-paper/20 md:block" />
        <CollabNode label="Projects" />
      </div>
    </section>
  );
}

function CollabNode({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-2.5">
      <div className="flex size-12 items-center justify-center rounded-full border border-paper/20">
        <span className="size-1.5 rounded-full bg-paper/70" />
      </div>
      <span className="text-[11px] uppercase tracking-[0.14em] text-paper/50">{label}</span>
    </div>
  );
}

function Practice() {
  return (
    <section id="practice" className="scroll-mt-20">
      <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-16 md:px-10 md:py-24 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="label-kicker">How we work</p>
          <h2 className="text-display mt-3 text-[32px] md:text-[42px]">
            A clear path from ambition to delivery
          </h2>
          <div className="mt-8 grid gap-6">
            {STEPS.map((s) => (
              <div key={s.n} className="grid grid-cols-[32px_1fr] gap-3">
                <span className="text-[12px] font-medium text-muted">{s.n}</span>
                <div>
                  <h3 className="text-[15px] font-medium">{s.title}</h3>
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-muted">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="overflow-hidden bg-paper-2">
          <img
            src="/images/studio.jpg"
            alt="GUS studio with architectural models"
            className="aspect-[4/3] w-full object-cover"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-line bg-cream">
      <div className="mx-auto max-w-[720px] px-5 py-16 text-center md:py-20">
        <p className="label-kicker">About</p>
        <h2 className="text-display mt-3 text-[32px] md:text-[42px]">Performance in practice</h2>
        <p className="mt-6 text-[16px] leading-[1.7] text-muted text-pretty">
          GUS exists for the gap between a high-performance brief and a building that actually
          delivers it. We sit between systems, products and people — not as another consultant in the
          stack, but as the infrastructure that keeps the project coherent.
        </p>
        <div className="mt-8">
          <BtnOutline to="/subscribe">Subscribe</BtnOutline>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[720px] px-5 py-20 text-center md:py-24">
        <h2 className="text-display text-[34px] md:text-[46px]">What are you building?</h2>
        <p className="mt-4 text-[16px] text-muted">
          Tell us about your project. We’ll help you find the clearest path to performance.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <BtnPrimary to="/contact">Start a Conversation</BtnPrimary>
          <BtnOutline to="/subscribe">Subscribe</BtnOutline>
        </div>
      </div>
    </section>
  );
}
