"use client";

import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = ["About", "Services", "Work", "Process", "Team", "Contact"];

export function Navigation() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/75 backdrop-blur-xl">
      <div className="shell flex h-20 items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-3 text-white"
          aria-label="Evermind Geek home"
        >
          <span className="grid size-10 place-items-center overflow-hidden rounded-xl bg-white shadow-lg">
            <Image
              src="/images/evermindgeek logo.jpg"
              alt=""
              width={44}
              height={44}
              className="size-full object-cover"
            />
          </span>
          <span className="text-sm font-extrabold uppercase tracking-[0.12em]">
            Evermind Geek
          </span>
        </a>
        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-semibold text-white/75 transition hover:text-white"
            >
              {link}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-white px-5 py-3 text-sm font-extrabold text-ink transition hover:bg-sky-50"
          >
            Let’s talk
          </a>
        </nav>
        <button
          onClick={() => setOpen(!open)}
          className="grid size-11 place-items-center rounded-full border border-white/20 text-white lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mx-5 rounded-2xl bg-white p-3 shadow-soft lg:hidden">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 font-bold hover:bg-mist"
            >
              {link}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
