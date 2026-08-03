"use client";

import { ArrowRight, Bot, Check, RotateCcw, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

const goals = [
  "Launch a new brand",
  "Build or improve a website",
  "Grow online visibility",
  "Create content and campaigns",
];
const stages = [
  "Just an idea",
  "Planning now",
  "Ready to start",
  "Improving something live",
];

export function SmartBrief() {
  const [goal, setGoal] = useState("");
  const [stage, setStage] = useState("");
  const recommendation = useMemo(() => {
    if (!goal || !stage) return null;
    if (goal.includes("website"))
      return "A strategy-led website sprint with UX, responsive development, SEO foundations and conversion tracking.";
    if (goal.includes("brand"))
      return "A focused brand foundation covering positioning, visual identity and a practical digital launch kit.";
    if (goal.includes("visibility"))
      return "A growth plan combining search visibility, channel strategy and measurable campaign experiments.";
    return "A content system with clear themes, campaign concepts and a repeatable publishing rhythm.";
  }, [goal, stage]);
  const brief = `Hello Evermind Geek, I used your Project Intelligence tool. My goal: ${goal}. Current stage: ${stage}. Recommendation: ${recommendation}`;
  return (
    <section id="smart-brief" className="section bg-white">
      <div className="shell">
        <div className="overflow-hidden rounded-[2rem] bg-ink text-white shadow-soft">
          <div className="grid lg:grid-cols-[.72fr_1.28fr]">
            <div className="relative border-b border-white/10 p-8 sm:p-12 lg:border-b-0 lg:border-r">
              <div className="absolute -left-16 -top-16 size-56 rounded-full bg-sky/20 blur-3xl" />
              <div className="relative">
                <span className="mb-8 grid size-14 place-items-center rounded-2xl bg-sky text-ink">
                  <Bot size={25} />
                </span>
                <p className="eyebrow text-sky">Project intelligence</p>
                <h2 className="text-balance text-3xl font-extrabold tracking-[-.04em] sm:text-5xl">
                  Find your smartest next move.
                </h2>
                <p className="mt-5 leading-7 text-white/55">
                  Answer two quick questions. We’ll turn them into a focused
                  starting recommendation for your project.
                </p>
              </div>
            </div>
            <div className="p-8 sm:p-12">
              <div>
                <p className="text-sm font-extrabold">
                  <span className="mr-3 text-sky">01</span>What are you trying
                  to achieve?
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {goals.map((item) => (
                    <button
                      key={item}
                      onClick={() => setGoal(item)}
                      className={`rounded-xl border p-4 text-left text-sm font-bold transition ${goal === item ? "border-sky bg-sky/10 text-sky" : "border-white/10 text-white/65 hover:border-white/30 hover:text-white"}`}
                    >
                      {goal === item && <Check className="mb-2" size={17} />}{" "}
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              <div className="mt-8">
                <p className="text-sm font-extrabold">
                  <span className="mr-3 text-sky">02</span>Where are you right
                  now?
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {stages.map((item) => (
                    <button
                      key={item}
                      onClick={() => setStage(item)}
                      className={`rounded-full border px-4 py-2.5 text-sm font-bold transition ${stage === item ? "border-sky bg-sky text-ink" : "border-white/10 text-white/60 hover:border-white/30 hover:text-white"}`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
              {recommendation && (
                <div className="mt-8 rounded-2xl border border-sky/30 bg-white/5 p-5">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-sky">
                    <Sparkles size={15} />
                    Recommended direction
                  </div>
                  <p className="mt-3 leading-7 text-white/75">
                    {recommendation}
                  </p>
                  <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={`https://wa.me/255766353243?text=${encodeURIComponent(brief)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary bg-sky text-ink hover:bg-white"
                    >
                      Discuss on WhatsApp <ArrowRight size={17} />
                    </a>
                    <a
                      href={`mailto:zephaniahmanento33@gmail.com?subject=${encodeURIComponent("My Evermind Geek project brief")}&body=${encodeURIComponent(brief)}`}
                      className="btn-secondary border-white/15 bg-transparent text-white hover:border-white/40"
                    >
                      Email my brief
                    </a>
                    <button
                      onClick={() => {
                        setGoal("");
                        setStage("");
                      }}
                      className="grid size-11 place-items-center rounded-full border border-white/10 text-white/50 hover:text-white"
                      aria-label="Restart"
                    >
                      <RotateCcw size={17} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
