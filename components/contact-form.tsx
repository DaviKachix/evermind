"use client";

import { FormEvent, useState } from "react";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

export function ContactForm() {
  const submit = useMutation(api.site.submitEnquiry);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    const form = new FormData(event.currentTarget);
    try {
      await submit({
        name: String(form.get("name")),
        email: String(form.get("email")),
        message: String(form.get("message")),
      });
      event.currentTarget.reset();
      setState("sent");
    } catch {
      setState("error");
    }
  }
  if (state === "sent")
    return (
      <div className="grid min-h-[380px] place-items-center rounded-2xl bg-mist p-8 text-center">
        <div>
          <CheckCircle2 className="mx-auto text-cobalt" size={42} />
          <h3 className="mt-5 text-2xl font-extrabold">Message received.</h3>
          <p className="mt-2 text-slate-500">
            Your enquiry is now in our CMS inbox. We’ll be in touch shortly.
          </p>
          <button
            onClick={() => setState("idle")}
            className="mt-6 text-sm font-bold text-cobalt"
          >
            Send another message
          </button>
        </div>
      </div>
    );
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {[
        ["Name", "name", "text", "Your name"],
        ["Email", "email", "email", "you@company.com"],
      ].map(([label, name, type, placeholder]) => (
        <label key={name} className="block text-sm font-bold">
          {label}
          <input
            required
            name={name}
            type={type}
            className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3.5 font-normal outline-none transition focus:border-cobalt focus:ring-4 focus:ring-red-50"
            placeholder={placeholder}
          />
        </label>
      ))}
      <label className="block text-sm font-bold">
        How can we help?
        <textarea
          required
          name="message"
          rows={5}
          className="mt-2 w-full resize-none rounded-xl border border-slate-200 px-4 py-3.5 font-normal outline-none transition focus:border-cobalt focus:ring-4 focus:ring-red-50"
          placeholder="Tell us about your project..."
        />
      </label>
      <button
        disabled={state === "sending"}
        className="btn-primary w-full disabled:opacity-60 sm:w-auto"
      >
        {state === "sending" ? (
          <>
            <Loader2 className="animate-spin" size={18} />
            Sending...
          </>
        ) : (
          <>
            Send enquiry <ArrowRight size={18} />
          </>
        )}
      </button>
      {state === "error" && (
        <p className="text-sm font-semibold text-red-600">
          Could not send right now. Please try again or email us directly.
        </p>
      )}
    </form>
  );
}
