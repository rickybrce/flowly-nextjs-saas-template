import { ReactNode } from "react";
import "@fontsource-variable/sora";
import { ArrowRightIcon, CheckCircleIcon, ChevronDownIcon, StarIcon } from "@heroicons/react/20/solid";
import {
  ChartBarIcon,
  DocumentMagnifyingGlassIcon,
  InboxStackIcon,
  ShieldCheckIcon,
  SparklesIcon,
  BoltIcon,
} from "@heroicons/react/24/outline";
import ColorSwitcher from "@/template-kit/ColorSwitcher";
import CategorySwitcher from "@/template-kit/CategorySwitcher";
import SiteHeader from "@/template-kit/SiteHeader";
import Photo from "@/template-kit/Photo";
import Reveal from "@/template-kit/Reveal";
import SocialLinks from "@/template-kit/SocialIcons";
import BackToTop from "@/template-kit/BackToTop";
import CookiesCont from "@/template-kit/CooliesContainer";
import { saasPalettes } from "@/template-kit/palettes";
import ContactForm from "../general/ContactForm";
import PricingPlans from "./PricingPlans";
import TemplateCredit from "@/template-kit/TemplateCredit";

// AI / SaaS startup landing page: dark page, glowing gradients, a product dashboard
// mock-up in the hero instead of a photo, bento feature grid and a billing switch.
// Font is self-hosted via @fontsource (see fonts.css .font-display-sora)
const display = { variable: "font-display-sora" };

export type SaasContent = typeof import("@/content/template.json");

type Props = {
  content: SaasContent;
  locale: string;
};

const featureIcons: { [key: string]: typeof SparklesIcon } = {
  sparkles: SparklesIcon,
  inbox: InboxStackIcon,
  document: DocumentMagnifyingGlassIcon,
  chart: ChartBarIcon,
  shield: ShieldCheckIcon,
};

function Logo({ c }: { c: SaasContent }) {
  return (
    <a href="#" className="flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand to-accent text-white shadow-lg shadow-brand/30">
        <BoltIcon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="font-display text-xl font-semibold tracking-tight">{c.general.companyName}</span>
    </a>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-accent ring-1 ring-inset ring-white/10">
      {children}
    </p>
  );
}

function Title({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`mt-5 text-balance font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl ${className}`}>{children}</h2>;
}

export default function Saas({ content: c, locale }: Props) {
  return (
    <ColorSwitcher palettes={saasPalettes} label={c.general.colorPicker}>
      <div className={`${display.variable} bg-slate-950 text-white/70`}>
        <CategorySwitcher locale={locale} />
        <SiteHeader
          variant="dark"
          logo={<Logo c={c} />}
          nav={c.nav}
          cta={c.cta}
          locale={locale}
          openLabel={c.general.open}
          closeLabel={c.general.close}
          fontClassName={display.variable}
          ctaClassName="rounded-xl"
        />
        <main>
          <Hero c={c} />
          <Logos c={c} />
          <Features c={c} />
          <How c={c} />
          <About c={c} />
          <Pricing c={c} />
          <Testimonials c={c} />
          <Faq c={c} />
          <Contact c={c} />
        </main>
        <Footer c={c} />
        <BackToTop label={c.general.backToTop} />
        <CookiesCont locale={locale} />
      </div>
    </ColorSwitcher>
  );
}

function Hero({ c }: { c: SaasContent }) {
  const hero = c.hero;
  const d = hero.dashboard;
  const max = Math.max(...d.chart);
  return (
    <section className="relative isolate overflow-hidden">
      {/* Glow and grid */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-12rem] h-[40rem] w-[70rem] -translate-x-1/2 rounded-full bg-brand/25 blur-[120px]" />
        <div className="absolute right-[-10rem] top-[20rem] h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(white_1px,transparent_1px),linear-gradient(90deg,white_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      </div>
      <div className="mx-auto max-w-7xl px-6 pb-20 pt-16 text-center sm:pt-24 lg:px-8">
        <div className="motion-safe:animate-fade-up">
          <a href={hero.primaryCta.url} className="inline-flex items-center gap-2 rounded-full bg-white/5 py-1 pl-1 pr-4 text-sm text-white/80 ring-1 ring-inset ring-white/15 transition hover:ring-white/30">
            <span className="rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-on-brand">AI</span>
            {hero.badge}
            <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
          </a>
          <h1 className="mx-auto mt-8 max-w-4xl text-balance font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {hero.titleStart}{" "}
            <span className="bg-gradient-to-r from-brand via-accent to-brand bg-[length:200%_auto] bg-clip-text text-transparent motion-safe:animate-shimmer">
              {hero.titleHighlight}
            </span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8">{hero.description}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href={hero.primaryCta.url} className="group inline-flex items-center gap-2 rounded-xl bg-brand px-7 py-4 text-sm font-semibold text-on-brand shadow-xl shadow-brand/30 transition hover:brightness-110">
              {hero.primaryCta.title}
              <ArrowRightIcon className="h-4 w-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <a href={hero.secondaryCta.url} className="inline-flex items-center rounded-xl bg-white/5 px-7 py-4 text-sm font-semibold text-white ring-1 ring-inset ring-white/15 transition hover:bg-white/10">
              {hero.secondaryCta.title}
            </a>
          </div>
          <p className="mt-6 text-sm text-white/50">{hero.note}</p>
        </div>

        {/* Product dashboard mock-up (pure HTML, no image needed) */}
        <div className="relative mx-auto mt-16 max-w-5xl motion-safe:animate-fade-up [animation-delay:200ms]">
          <div aria-hidden="true" className="absolute -inset-px rounded-3xl bg-gradient-to-b from-white/25 to-white/0" />
          <div className="relative grid gap-px overflow-hidden rounded-3xl bg-white/10 text-left shadow-2xl shadow-brand/20 lg:grid-cols-[1.4fr_1fr]">
            <div className="bg-slate-900 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="font-display text-lg font-semibold text-white">{d.title}</p>
                <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">{d.saved}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {d.items.map((item) => (
                  <li key={item.label} className="flex items-center gap-4 rounded-2xl bg-white/[0.04] px-4 py-3.5 ring-1 ring-inset ring-white/5">
                    <CheckCircleIcon className={`h-5 w-5 flex-none ${item.status === "Done" ? "text-accent" : "animate-pulse text-white/40"}`} aria-hidden="true" />
                    <span className="flex-1 text-sm text-white/85">{item.label}</span>
                    <span className="hidden rounded-md bg-white/5 px-2 py-1 text-xs text-white/50 sm:inline">{item.tool}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col bg-slate-900 p-6 sm:p-8">
              <p className="text-sm text-white/60">{d.chartLabel}</p>
              <p className="mt-2 font-display text-4xl font-semibold text-white">{d.chart.reduce((a, b) => a + b, 0)}</p>
              <div className="mt-8 flex flex-1 items-end gap-2" aria-hidden="true">
                {d.chart.map((v, i) => (
                  <div key={i} className="flex-1 rounded-t-lg bg-gradient-to-t from-brand to-accent" style={{ height: `${Math.max(12, (v / max) * 100)}%`, minHeight: "1.5rem", opacity: 0.45 + (i / d.chart.length) * 0.55 }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Logos({ c }: { c: SaasContent }) {
  const items = [...c.logos.items, ...c.logos.items];
  return (
    <section className="border-y border-white/5 py-10">
      <p className="text-center text-sm text-white/50">{c.logos.title}</p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        <ul className="flex w-max gap-16 motion-safe:animate-marquee">
          {items.map((name, i) => (
            <li key={i} aria-hidden={i >= c.logos.items.length} className="font-display text-2xl font-semibold tracking-tight text-white/35">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Bento grid: large cards span two columns
function Features({ c }: { c: SaasContent }) {
  const f = c.features;
  return (
    <section id={f.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>{f.eyebrow}</Eyebrow>
          <Title>{f.title}</Title>
          <p className="mt-6 text-lg leading-8">{f.description}</p>
        </Reveal>
        <div className="mt-16 grid gap-4 md:grid-cols-3">
          {f.items.map((item, i) => {
            const Icon = featureIcons[item.icon] ?? SparklesIcon;
            const large = item.size === "large";
            return (
              <Reveal key={item.title} delay={i * 0.05} className={large ? "md:col-span-2" : ""}>
                <div className="group relative h-full overflow-hidden rounded-3xl bg-white/[0.03] p-8 ring-1 ring-inset ring-white/10 transition hover:bg-white/[0.05]">
                  <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand/20 opacity-0 blur-3xl transition group-hover:opacity-100" />
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand/30 to-accent/20 text-white ring-1 ring-inset ring-white/15">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className={`mt-8 font-display font-semibold text-white ${large ? "text-2xl sm:text-3xl" : "text-xl"}`}>{item.title}</h3>
                  <p className={`mt-3 leading-7 ${large ? "max-w-lg text-lg" : ""}`}>{item.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function How({ c }: { c: SaasContent }) {
  const h = c.how;
  return (
    <section id={h.id} className="scroll-mt-20 bg-white/[0.02] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>{h.eyebrow}</Eyebrow>
          <Title>{h.title}</Title>
        </Reveal>
        <ol className="mt-16 grid gap-6 md:grid-cols-3">
          {h.steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.08}>
              <li className="relative h-full rounded-3xl border border-white/10 p-8">
                <span className="font-display text-6xl font-semibold text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.25)]">
                  0{i + 1}
                </span>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 leading-7">{step.description}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-16 rounded-3xl bg-gradient-to-r from-brand/15 via-white/[0.03] to-accent/10 p-8 ring-1 ring-inset ring-white/10 sm:p-10">
          <h3 className="font-display text-lg font-semibold text-white">{h.integrationsTitle}</h3>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            {h.integrations.map((name) => (
              <li key={name} className="rounded-full bg-slate-950/60 px-4 py-2 text-sm font-medium text-white/80 ring-1 ring-inset ring-white/10">
                {name}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

function About({ c }: { c: SaasContent }) {
  const a = c.about;
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        <Reveal className="relative pb-16 pr-10 sm:pr-24">
          <Photo src={a.image} alt={a.title} label={a.imageLabel} tone="dark" className="aspect-[3/2] rounded-3xl ring-1 ring-white/10" sizes="(min-width: 1024px) 40vw, 90vw" />
          <Photo
            src={a.image2}
            label={a.image2Label}
            tone="dark"
            className="absolute bottom-0 right-0 aspect-[4/3] w-1/2 rounded-2xl shadow-2xl ring-4 ring-slate-950"
            sizes="(min-width: 1024px) 20vw, 45vw"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <Title>{a.title}</Title>
          {a.paragraphs.map((p) => (
            <p key={p} className="mt-6 text-lg leading-8">
              {p}
            </p>
          ))}
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {a.stats.map((s) => (
              <div key={s.label}>
                <dd className="font-display text-3xl font-semibold text-white">{s.value}</dd>
                <dt className="mt-1 text-sm text-white/50">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Pricing({ c }: { c: SaasContent }) {
  const p = c.pricing;
  return (
    <section id={p.id} className="relative isolate scroll-mt-20 py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-1/3 -z-10 mx-auto h-96 max-w-4xl rounded-full bg-brand/15 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow>{p.eyebrow}</Eyebrow>
          <Title>{p.title}</Title>
          <p className="mt-6 text-lg leading-8">{p.description}</p>
        </Reveal>
        <Reveal delay={0.1} className="mt-12">
          <PricingPlans plans={p.plans} labels={p} url={c.cta.url} />
        </Reveal>
      </div>
    </section>
  );
}

function Testimonials({ c }: { c: SaasContent }) {
  const t = c.testimonials;
  return (
    <section id={t.id} className="scroll-mt-20 bg-white/[0.02] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <Eyebrow>{t.eyebrow}</Eyebrow>
          <Title>{t.title}</Title>
        </Reveal>
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {t.items.map((item, i) => (
            <Reveal key={item.name} delay={i * 0.08}>
              <figure className="flex h-full flex-col rounded-3xl bg-slate-900 p-8 ring-1 ring-inset ring-white/10">
                <div className="flex gap-1 text-accent" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <StarIcon key={s} className="h-4 w-4" />
                  ))}
                </div>
                <blockquote className="mt-6 flex-1 text-lg leading-8 text-white/85">&ldquo;{item.quote}&rdquo;</blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-brand to-accent text-sm font-semibold text-white">{item.initials}</span>
                  <span>
                    <span className="block font-semibold text-white">{item.name}</span>
                    <span className="text-sm text-white/50">{item.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Native <details> accordion, works without JavaScript
function Faq({ c }: { c: SaasContent }) {
  const f = c.faq;
  return (
    <section id={f.id} className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_1.6fr] lg:px-8">
        <Reveal>
          <Eyebrow>{f.eyebrow}</Eyebrow>
          <Title>{f.title}</Title>
        </Reveal>
        <Reveal delay={0.1} className="divide-y divide-white/10 border-y border-white/10">
          {f.items.map((item, i) => (
            <details key={item.question} className="group py-6" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg font-semibold text-white [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDownIcon className="h-5 w-5 flex-none text-white/50 transition group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-4 max-w-2xl leading-7">{item.answer}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

function Contact({ c }: { c: SaasContent }) {
  const band = c.ctaBand;
  const contact = c.contact;
  return (
    <section id={contact.id} className="scroll-mt-20 px-4 pb-24 sm:px-6 lg:px-8">
      <div className="relative isolate mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand via-brand/80 to-accent/70 px-6 py-16 sm:px-12 lg:py-20">
        <div aria-hidden="true" className="absolute inset-0 -z-10 opacity-20 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="text-balance font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl">{band.title}</h2>
            <p className="mt-6 text-lg leading-8 text-white/85">{band.description}</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href={c.pricing.id ? `#${c.pricing.id}` : c.cta.url} className="rounded-xl bg-white px-7 py-4 text-sm font-semibold text-slate-950 transition hover:bg-white/90">
                {band.button}
              </a>
            </div>
            <div className="mt-12 border-t border-white/25 pt-8">
              <h3 className="font-display text-2xl font-semibold text-white">{contact.title}</h3>
              <p className="mt-2 text-white/80">{contact.description}</p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-white p-6 text-slate-900 shadow-2xl sm:p-8">
              <ContactForm email={c.footer.email} labels={contact.form} />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer({ c }: { c: SaasContent }) {
  const f = c.footer;
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.2fr] lg:px-8">
        <div className="text-white">
          <Logo c={c} />
          <p className="mt-6 max-w-sm text-sm leading-6 text-white/60">{f.description}</p>
          <SocialLinks items={f.social} className="mt-6 flex gap-3" linkClassName="grid h-10 w-10 place-items-center rounded-xl bg-white/5 text-white/70 ring-1 ring-inset ring-white/10 transition hover:text-white" />
        </div>
        {[
          { title: f.productTitle, links: f.productLinks },
          { title: f.companyTitle, links: f.companyLinks },
        ].map((col) => (
          <div key={col.title}>
            <h3 className="text-sm font-semibold text-white">{col.title}</h3>
            <ul className="mt-6 space-y-3 text-sm">
              {col.links.map((l) => (
                <li key={l}>
                  <a href="#" className="transition hover:text-white">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="text-sm font-semibold text-white">{f.contactTitle}</h3>
          <ul className="mt-6 space-y-3 text-sm">
            <li>{f.address}</li>
            <li>
              <a href={`tel:${f.phone.replace(/[^\d+]/g, "")}`} className="transition hover:text-white">
                {f.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${f.email}`} className="transition hover:text-white">
                {f.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto max-w-7xl border-t border-white/10 px-6 py-6 text-xs text-white/40 lg:px-8">
        &copy; {year} {c.general.copyright}<TemplateCredit />
      </p>
    </footer>
  );
}
