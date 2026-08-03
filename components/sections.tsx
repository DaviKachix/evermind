import Image from "next/image";
import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Megaphone,
  MonitorSmartphone,
  MousePointer2,
  PenTool,
  Phone,
  Play,
  Search,
  Settings2,
  Sparkles,
  Target,
  Users,
  Youtube,
} from "lucide-react";
import type { SiteContent } from "@/lib/content";
import { HorizontalRail } from "./horizontal-rail";
import { ContactForm } from "./contact-form";

const icons = {
  MonitorSmartphone,
  PenTool,
  Megaphone,
  Search,
  Clapperboard,
  Settings2,
};

export function Hero({ content }: { content: SiteContent }) {
  return (
    <>
      <section
        id="top"
        className="relative min-h-[820px] overflow-hidden bg-ink text-white"
      >
        <Image
          src="/images/home-bg.jpg"
          alt="Creative team collaborating"
          fill
          priority
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,17,31,.97)_0%,rgba(7,17,31,.78)_52%,rgba(7,17,31,.35)_100%)]" />
        <div className="absolute -right-32 top-32 size-[500px] rounded-full bg-sky/20 blur-[110px]" />
        <div className="shell relative flex min-h-[820px] items-center pt-20">
          <div className="max-w-4xl py-24">
            <p className="mb-7 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.2em] text-sky">
              <Sparkles size={16} />
              {content.hero.eyebrow}
            </p>
            <h1 className="display max-w-4xl text-5xl sm:text-7xl lg:text-[86px]">
              {content.hero.title}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
              {content.hero.description}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                className="btn-primary bg-sky text-ink hover:bg-white"
              >
                {content.hero.primaryCta}
                <ArrowRight size={18} />
              </a>
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white hover:bg-white/10"
              >
                <Play size={16} fill="currentColor" />
                {content.hero.secondaryCta}
              </a>
            </div>
            <div className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/15 pt-7">
              <div>
                <strong className="text-xl font-extrabold">05+</strong>
                <p className="mt-1 text-xs uppercase tracking-[.16em] text-white/40">
                  Years creating
                </p>
              </div>
              <div>
                <strong className="text-xl font-extrabold">360°</strong>
                <p className="mt-1 text-xs uppercase tracking-[.16em] text-white/40">
                  Digital thinking
                </p>
              </div>
              <div>
                <strong className="text-xl font-extrabold">TZ · Global</strong>
                <p className="mt-1 text-xs uppercase tracking-[.16em] text-white/40">
                  Built in Arusha
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="overflow-hidden border-y border-slate-200 bg-white py-5">
        <div className="animate-marquee flex w-max items-center whitespace-nowrap text-xs font-extrabold uppercase tracking-[.2em] text-slate-400">
          {[...Array(2)].flatMap((_, copy) =>
            [
              "Strategy",
              "Branding",
              "Web experiences",
              "Social media",
              "Content",
              "Technology",
            ].map((item, i) => (
              <span key={`${copy}-${item}`} className="flex items-center">
                <span className="mx-8 text-sky">✦</span>
                {item}
              </span>
            )),
          )}
        </div>
      </div>
    </>
  );
}

export function About({ content }: { content: SiteContent }) {
  const aboutIcons = [Target, Sparkles, Users];
  return (
    <section id="about" className="section bg-white">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow">{content.about.eyebrow}</p>
            <h2 className="section-title">{content.about.title}</h2>
          </div>
          <div>
            <p className="text-lg leading-8 text-slate-600">
              {content.about.description}
            </p>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {content.about.values.map((item, i) => {
                const Icon = aboutIcons[i] ?? Check;
                return (
                  <article
                    key={item.title}
                    className="border-t border-slate-200 pt-6"
                  >
                    <Icon className="mb-5 text-cobalt" />
                    <h3 className="font-extrabold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Services({ content }: { content: SiteContent }) {
  return (
    <section id="services" className="section overflow-hidden bg-mist">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">What we do</p>
            <h2 className="section-title">
              One partner. Every part of your digital growth.
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.15em] text-slate-400">
            <MousePointer2 size={16} />
            Scroll sideways
          </div>
        </div>
        <HorizontalRail label="Services">
          <div className="flex gap-5 pb-5">
            {content.services.map((service, i) => {
              const Icon =
                icons[service.icon as keyof typeof icons] ?? Sparkles;
              return (
                <a
                  href="#smart-brief"
                  aria-label={`Start a ${service.title} project`}
                  key={service.title}
                  className="group min-h-[390px] w-[82vw] max-w-[370px] shrink-0 snap-start rounded-3xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:bg-ink hover:text-white focus:outline-none focus:ring-4 focus:ring-red-100 sm:p-10"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-red-50 text-cobalt transition group-hover:bg-white/10 group-hover:text-sky">
                    <Icon size={23} />
                  </span>
                  <p className="mt-8 text-xs font-bold text-slate-400">
                    0{i + 1}
                  </p>
                  <h3 className="mt-3 text-xl font-extrabold">
                    {service.title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-500 transition group-hover:text-white/65">
                    {service.description}
                  </p>
                  <span className="mt-7 flex items-center gap-2 text-sm font-bold text-cobalt transition group-hover:text-sky">
                    Start this project <ArrowRight size={18} />
                  </span>
                </a>
              );
            })}
          </div>
        </HorizontalRail>
      </div>
    </section>
  );
}

export function Work({ content }: { content: SiteContent }) {
  return (
    <section id="work" className="section overflow-hidden bg-ink text-white">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow text-sky">Selected capabilities</p>
            <h2 className="section-title">
              Work designed to move business forward.
            </h2>
          </div>
          <a
            href="#contact"
            className="flex items-center gap-2 font-bold text-sky"
          >
            Build something with us <ArrowRight size={18} />
          </a>
        </div>
        <HorizontalRail label="Selected work" dark>
          <div className="flex gap-6 pb-5">
            {content.portfolio.map((item, i) => (
              <a
                href="#smart-brief"
                aria-label={`Discuss a project like ${item.title}`}
                key={item.title}
                className={`group relative min-h-[460px] w-[86vw] shrink-0 snap-center overflow-hidden rounded-3xl focus:outline-none focus:ring-4 focus:ring-sky sm:w-[68vw] lg:w-[62vw] ${i % 2 ? "lg:translate-y-10" : ""}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
                  <p className="text-xs font-extrabold uppercase tracking-[.2em] text-sky">
                    {item.category}
                  </p>
                  <div className="mt-3 flex items-end justify-between gap-5">
                    <div>
                      <h3 className="text-2xl font-extrabold sm:text-3xl">
                        {item.title}
                      </h3>
                      <p className="mt-2 max-w-xl text-sm leading-6 text-white/65">
                        {item.description}
                      </p>
                    </div>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-ink transition group-hover:rotate-6 group-hover:bg-sky">
                      <ExternalLink size={18} />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </HorizontalRail>
      </div>
    </section>
  );
}

export function Process() {
  const steps = [
    {
      number: "01",
      title: "Discover",
      text: "We listen, question and define the real opportunity before deciding what to make.",
    },
    {
      number: "02",
      title: "Design",
      text: "Strategy becomes a clear visual direction, purposeful content and an intuitive experience.",
    },
    {
      number: "03",
      title: "Build",
      text: "We craft the system with care, test the details and optimize for every important screen.",
    },
    {
      number: "04",
      title: "Grow",
      text: "Launch is the beginning. We learn, refine and help your digital presence keep moving forward.",
    },
  ];
  return (
    <section className="section relative overflow-hidden bg-[#F2F0EC]">
      <div className="absolute -right-32 -top-32 size-[420px] rounded-full bg-sky/25 blur-[100px]" />
      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">How we work</p>
            <h2 className="section-title">
              A clear process.
              <br />
              No mystery.
            </h2>
            <p className="mt-6 max-w-sm leading-7 text-slate-600">
              Premium work comes from focused thinking, honest collaboration and
              careful execution.
            </p>
            <div className="animate-float mt-10 hidden w-fit rounded-2xl border border-white/70 bg-white/65 px-5 py-4 text-xs font-bold uppercase tracking-[.16em] text-cobalt shadow-soft backdrop-blur md:block">
              Scroll to explore ↓
            </div>
          </div>
          <div>
            {steps.map((step, i) => (
              <article
                key={step.number}
                className="grid gap-5 border-t border-ink/15 py-9 sm:grid-cols-[80px_1fr] sm:py-12"
              >
                <span className="font-mono text-sm font-bold text-cobalt">
                  {step.number}
                </span>
                <div>
                  <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-lg leading-7 text-slate-600">
                    {step.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Team({ content }: { content: SiteContent }) {
  return (
    <section id="team" className="section bg-white">
      <div className="shell grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:items-end">
        <div>
          <p className="eyebrow">The people</p>
          <h2 className="section-title">
            Small team.
            <br />
            Serious ideas.
          </h2>
          <p className="mt-6 max-w-md leading-7 text-slate-500">
            A focused team of creative and technical thinkers who care deeply
            about the details—and the outcome.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {content.team.map((member) => (
            <article
              key={member.name}
              className="overflow-hidden rounded-3xl bg-mist"
            >
              <div className="relative aspect-[4/4.3]">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top grayscale transition duration-500 hover:grayscale-0"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-extrabold">{member.name}</h3>
                <p className="mt-1 text-sm font-bold text-cobalt">
                  {member.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact({ content }: { content: SiteContent }) {
  return (
    <section id="contact" className="section bg-navy">
      <div className="shell">
        <div className="rounded-[2rem] bg-white p-7 shadow-soft sm:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="eyebrow">Let’s make something work</p>
              <h2 className="section-title">Tell us what you’re building.</h2>
              <p className="mt-6 leading-7 text-slate-500">
                Share a little about your goal. We’ll come back with useful
                questions, clear next steps and no hard sell.
              </p>
              <div className="mt-10 space-y-5 text-sm font-semibold">
                <a
                  className="flex items-center gap-3"
                  href={`tel:${content.brand.phone.replace(/\s/g, "")}`}
                >
                  <Phone className="text-cobalt" size={19} />
                  {content.brand.phone}
                </a>
                <a
                  className="flex items-center gap-3"
                  href={`mailto:${content.brand.email}`}
                >
                  <Mail className="text-cobalt" size={19} />
                  {content.brand.email}
                </a>
                <p className="flex items-start gap-3">
                  <MapPin className="mt-0.5 shrink-0 text-cobalt" size={19} />
                  {content.brand.address}
                </p>
              </div>
            </div>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer({ content }: { content: SiteContent }) {
  const socials = [
    { name: "Facebook", href: content.social.facebook, Icon: Facebook },
    { name: "Instagram", href: content.social.instagram, Icon: Instagram },
    { name: "YouTube", href: content.social.youtube, Icon: Youtube },
  ];
  return (
    <footer className="bg-ink py-14 text-white">
      <div className="shell">
        <div className="flex flex-col gap-10 border-b border-white/10 pb-10 sm:flex-row sm:items-start sm:justify-between">
          <a href="#top" className="group">
            <p className="text-lg font-extrabold uppercase tracking-[.12em] transition group-hover:text-sky">
              Evermind Geek
            </p>
            <p className="mt-2 text-sm text-white/45">
              {content.brand.tagline}
            </p>
          </a>
          <nav
            className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-white/60"
            aria-label="Footer navigation"
          >
            {["About", "Services", "Work", "Process", "Team", "Contact"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="transition hover:text-sky"
                >
                  {item}
                </a>
              ),
            )}
          </nav>
          <div className="flex items-center gap-3">
            {socials.map(({ name, href, Icon }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={name}
                className="grid size-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:-translate-y-0.5 hover:border-sky hover:text-sky"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-3 pt-7 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Evermind Geek. All rights reserved.
          </p>
          <p>
            Made by{" "}
            <a
              href="https://lakedavids.space"
              target="_blank"
              rel="noreferrer"
              className="font-bold text-white/70 transition hover:text-sky"
            >
              Lakesoftwares ↗
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
