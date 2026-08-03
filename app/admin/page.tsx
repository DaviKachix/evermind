"use client";

import { ChangeEvent, useEffect, useState } from "react";
import Link from "next/link";
import {
  ConvexProvider,
  ConvexReactClient,
  useMutation,
  useQuery,
} from "convex/react";
import { api } from "@/convex/_generated/api";
import { defaultContent, type SiteContent } from "@/lib/content";
import {
  ArrowLeft,
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  Eye,
  FileImage,
  Inbox,
  LayoutDashboard,
  Loader2,
  Plus,
  Save,
  Settings,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";

type Tab =
  | "overview"
  | "identity"
  | "hero"
  | "about"
  | "services"
  | "work"
  | "team"
  | "contact"
  | "media"
  | "inbox";
const nav: { id: Tab; label: string; icon: typeof Settings }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "identity", label: "Brand & contact", icon: Settings },
  { id: "hero", label: "Hero", icon: Sparkles },
  { id: "about", label: "About", icon: BarChart3 },
  { id: "services", label: "Services", icon: BriefcaseBusiness },
  { id: "work", label: "Portfolio", icon: FileImage },
  { id: "team", label: "Team", icon: Users },
  { id: "media", label: "Media library", icon: FileImage },
  { id: "inbox", label: "Enquiries", icon: Inbox },
];

const fieldClass =
  "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-cobalt focus:ring-4 focus:ring-red-50";
function Field({
  label,
  value,
  onChange,
  area = false,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  area?: boolean;
  hint?: string;
}) {
  const Input = area ? "textarea" : "input";
  return (
    <label className="block text-sm font-bold text-ink">
      {label}
      <Input
        value={value}
        rows={area ? 4 : undefined}
        onChange={(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
          onChange(e.target.value)
        }
        className={fieldClass}
      />
      {hint && (
        <span className="mt-1 block text-xs font-normal text-slate-400">
          {hint}
        </span>
      )}
    </label>
  );
}
function Panel({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-xl font-extrabold">{title}</h2>
      {description && (
        <p className="mt-2 text-sm text-slate-500">{description}</p>
      )}
      <div className="mt-7">{children}</div>
    </section>
  );
}

function Cms() {
  const remote = useQuery(api.site.get) as SiteContent | null | undefined;
  const saveContent = useMutation(api.site.save);
  const generateUploadUrl = useMutation(api.media.generateUploadUrl);
  const saveMedia = useMutation(api.media.save);
  const [content, setContent] = useState<SiteContent>(defaultContent);
  const [tab, setTab] = useState<Tab>("overview");
  const [secret, setSecret] = useState("");
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const [menu, setMenu] = useState(false);
  useEffect(() => {
    if (remote) setContent(remote);
  }, [remote]);
  const enquiries = useQuery(
    api.site.listEnquiries,
    secret ? { adminSecret: secret } : "skip",
  ) as any[] | undefined;
  const media = useQuery(
    api.media.list,
    secret ? { adminSecret: secret } : "skip",
  ) as any[] | undefined;
  const setSection = <K extends keyof SiteContent>(
    key: K,
    value: SiteContent[K],
  ) => setContent((c) => ({ ...c, [key]: value }));
  const updateObject = <K extends "brand" | "hero" | "about" | "social">(
    key: K,
    field: string,
    value: string,
  ) => setSection(key, { ...content[key], [field]: value } as SiteContent[K]);
  async function publish() {
    setSaving(true);
    setNotice("");
    try {
      await saveContent({ content, adminSecret: secret });
      setNotice("Published successfully");
    } catch (e) {
      setNotice(e instanceof Error ? e.message : "Publish failed");
    } finally {
      setSaving(false);
    }
  }
  async function upload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !secret) return;
    setNotice("Uploading...");
    try {
      const url = await generateUploadUrl({ adminSecret: secret });
      const result = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      });
      const { storageId } = await result.json();
      await saveMedia({
        storageId,
        name: file.name,
        type: file.type,
        size: file.size,
        adminSecret: secret,
      });
      setNotice("Media uploaded");
    } catch {
      setNotice("Upload failed");
    }
  }
  const arrayUpdate = (
    key: "services" | "portfolio" | "team",
    index: number,
    field: string,
    value: string,
  ) =>
    setSection(
      key,
      content[key].map((item, i) =>
        i === index ? { ...item, [field]: value } : item,
      ) as any,
    );
  const remove = (key: "services" | "portfolio" | "team", index: number) =>
    setSection(key, content[key].filter((_, i) => i !== index) as any);

  return (
    <div className="min-h-screen bg-mist text-ink">
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-white/10 bg-ink p-5 text-white transition lg:translate-x-0 ${menu ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-full flex-col">
          <div className="px-3 py-4">
            <p className="text-xs font-extrabold uppercase tracking-[.18em] text-sky">
              Evermind Geek
            </p>
            <h1 className="mt-2 text-xl font-extrabold">Content Studio</h1>
          </div>
          <nav className="mt-5 space-y-1">
            {nav.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => {
                  setTab(id);
                  setMenu(false);
                }}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold transition ${tab === id ? "bg-white text-ink" : "text-white/55 hover:bg-white/5 hover:text-white"}`}
              >
                <Icon size={18} />
                {label}
                {id === "inbox" && enquiries?.length ? (
                  <span className="ml-auto rounded-full bg-sky px-2 py-0.5 text-[10px] text-ink">
                    {enquiries.length}
                  </span>
                ) : null}
              </button>
            ))}
          </nav>
          <div className="mt-auto rounded-xl bg-white/5 p-4">
            <label className="text-xs font-bold text-white/50">
              Admin secret
              <input
                type="password"
                value={secret}
                onChange={(e) => setSecret(e.target.value)}
                placeholder="Required to publish"
                className="mt-2 w-full rounded-lg border border-white/10 bg-white/10 px-3 py-2.5 text-sm text-white outline-none focus:border-sky"
              />
            </label>
          </div>
        </div>
      </aside>
      <main className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
          <div className="flex h-20 items-center gap-4 px-5 sm:px-8">
            <button
              onClick={() => setMenu(!menu)}
              className="grid size-10 place-items-center rounded-xl border lg:hidden"
            >
              ☰
            </button>
            <div>
              <p className="text-xs font-bold uppercase tracking-[.14em] text-slate-400">
                CMS / {tab}
              </p>
              <p className="font-extrabold">Manage website</p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Link
                href="/"
                target="_blank"
                className="btn-secondary hidden sm:inline-flex"
              >
                <Eye size={17} />
                Preview
              </Link>
              <button
                onClick={publish}
                disabled={!secret || saving}
                className="btn-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                {saving ? (
                  <Loader2 className="animate-spin" size={17} />
                ) : (
                  <Save size={17} />
                )}
                Publish
              </button>
            </div>
          </div>
        </header>
        <div className="mx-auto max-w-6xl space-y-6 p-5 sm:p-8">
          {notice && (
            <div
              className={`rounded-xl px-4 py-3 text-sm font-bold ${notice.includes("success") || notice.includes("uploaded") ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-cobalt"}`}
            >
              {notice}
            </div>
          )}
          {tab === "overview" && (
            <>
              <div className="grid gap-4 sm:grid-cols-3">
                <Stat label="Services" value={content.services.length} />
                <Stat
                  label="Portfolio items"
                  value={content.portfolio.length}
                />
                <Stat label="Team members" value={content.team.length} />
              </div>
              <Panel
                title="Website status"
                description="Your public website is connected to this Convex deployment."
              >
                <div className="flex items-center gap-3 rounded-xl bg-emerald-50 p-4 text-sm font-bold text-emerald-700">
                  <CheckCircle2 size={20} />
                  Live content connection active
                </div>
              </Panel>
            </>
          )}
          {tab === "identity" && (
            <>
              <Panel title="Brand and contact">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Business name"
                    value={content.brand.name}
                    onChange={(v) => updateObject("brand", "name", v)}
                  />
                  <Field
                    label="Tagline"
                    value={content.brand.tagline}
                    onChange={(v) => updateObject("brand", "tagline", v)}
                  />
                  <Field
                    label="Phone"
                    value={content.brand.phone}
                    onChange={(v) => updateObject("brand", "phone", v)}
                  />
                  <Field
                    label="Email"
                    value={content.brand.email}
                    onChange={(v) => updateObject("brand", "email", v)}
                  />
                  <div className="sm:col-span-2">
                    <Field
                      label="Address"
                      value={content.brand.address}
                      onChange={(v) => updateObject("brand", "address", v)}
                    />
                  </div>
                </div>
              </Panel>
              <Panel title="Social links">
                <div className="grid gap-5 sm:grid-cols-2">
                  {Object.entries(content.social).map(([k, v]) => (
                    <Field
                      key={k}
                      label={k[0].toUpperCase() + k.slice(1)}
                      value={v}
                      onChange={(x) => updateObject("social", k, x)}
                    />
                  ))}
                </div>
              </Panel>
            </>
          )}
          {tab === "hero" && (
            <Panel
              title="Homepage hero"
              description="The first message visitors see."
            >
              <div className="space-y-5">
                <Field
                  label="Eyebrow"
                  value={content.hero.eyebrow}
                  onChange={(v) => updateObject("hero", "eyebrow", v)}
                />
                <Field
                  label="Headline"
                  value={content.hero.title}
                  onChange={(v) => updateObject("hero", "title", v)}
                  area
                />
                <Field
                  label="Description"
                  value={content.hero.description}
                  onChange={(v) => updateObject("hero", "description", v)}
                  area
                />
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field
                    label="Primary button"
                    value={content.hero.primaryCta}
                    onChange={(v) => updateObject("hero", "primaryCta", v)}
                  />
                  <Field
                    label="Secondary button"
                    value={content.hero.secondaryCta}
                    onChange={(v) => updateObject("hero", "secondaryCta", v)}
                  />
                </div>
              </div>
            </Panel>
          )}
          {tab === "about" && (
            <Panel title="About section">
              <div className="space-y-5">
                <Field
                  label="Eyebrow"
                  value={content.about.eyebrow}
                  onChange={(v) => updateObject("about", "eyebrow", v)}
                />
                <Field
                  label="Title"
                  value={content.about.title}
                  onChange={(v) => updateObject("about", "title", v)}
                  area
                />
                <Field
                  label="Description"
                  value={content.about.description}
                  onChange={(v) => updateObject("about", "description", v)}
                  area
                />
                {content.about.values.map((item, i) => (
                  <div
                    key={i}
                    className="grid gap-4 rounded-xl bg-mist p-4 sm:grid-cols-2"
                  >
                    <Field
                      label="Value title"
                      value={item.title}
                      onChange={(v) =>
                        setSection("about", {
                          ...content.about,
                          values: content.about.values.map((x, j) =>
                            j === i ? { ...x, title: v } : x,
                          ),
                        })
                      }
                    />
                    <Field
                      label="Description"
                      value={item.description}
                      onChange={(v) =>
                        setSection("about", {
                          ...content.about,
                          values: content.about.values.map((x, j) =>
                            j === i ? { ...x, description: v } : x,
                          ),
                        })
                      }
                    />
                  </div>
                ))}
              </div>
            </Panel>
          )}
          {tab === "services" && (
            <Collection
              title="Services"
              add={() =>
                setSection("services", [
                  ...content.services,
                  {
                    title: "New service",
                    description: "Describe this service.",
                    icon: "Sparkles",
                  },
                ])
              }
            >
              {content.services.map((item, i) => (
                <Card key={i} remove={() => remove("services", i)}>
                  <Field
                    label="Title"
                    value={item.title}
                    onChange={(v) => arrayUpdate("services", i, "title", v)}
                  />
                  <Field
                    label="Description"
                    value={item.description}
                    onChange={(v) =>
                      arrayUpdate("services", i, "description", v)
                    }
                    area
                  />
                  <Field
                    label="Icon name"
                    value={item.icon}
                    onChange={(v) => arrayUpdate("services", i, "icon", v)}
                    hint="Lucide icon: MonitorSmartphone, PenTool, Search, etc."
                  />
                </Card>
              ))}
            </Collection>
          )}
          {tab === "work" && (
            <Collection
              title="Portfolio"
              add={() =>
                setSection("portfolio", [
                  ...content.portfolio,
                  {
                    title: "New project",
                    category: "Category",
                    image: "/images/portfolio-img2.jpg",
                    description: "Project description",
                  },
                ])
              }
            >
              {content.portfolio.map((item, i) => (
                <Card key={i} remove={() => remove("portfolio", i)}>
                  <Field
                    label="Title"
                    value={item.title}
                    onChange={(v) => arrayUpdate("portfolio", i, "title", v)}
                  />
                  <Field
                    label="Category"
                    value={item.category}
                    onChange={(v) => arrayUpdate("portfolio", i, "category", v)}
                  />
                  <Field
                    label="Image URL"
                    value={item.image}
                    onChange={(v) => arrayUpdate("portfolio", i, "image", v)}
                  />
                  <Field
                    label="Description"
                    value={item.description}
                    onChange={(v) =>
                      arrayUpdate("portfolio", i, "description", v)
                    }
                    area
                  />
                </Card>
              ))}
            </Collection>
          )}
          {tab === "team" && (
            <Collection
              title="Team"
              add={() =>
                setSection("team", [
                  ...content.team,
                  {
                    name: "New team member",
                    role: "Role",
                    image: "/images/member-1.jpg",
                  },
                ])
              }
            >
              {content.team.map((item, i) => (
                <Card key={i} remove={() => remove("team", i)}>
                  <Field
                    label="Name"
                    value={item.name}
                    onChange={(v) => arrayUpdate("team", i, "name", v)}
                  />
                  <Field
                    label="Role"
                    value={item.role}
                    onChange={(v) => arrayUpdate("team", i, "role", v)}
                  />
                  <Field
                    label="Image URL"
                    value={item.image}
                    onChange={(v) => arrayUpdate("team", i, "image", v)}
                  />
                </Card>
              ))}
            </Collection>
          )}
          {tab === "media" && (
            <Panel
              title="Media library"
              description="Upload images to Convex storage, then copy their URL into a portfolio or team image field."
            >
              <label className="btn-primary cursor-pointer">
                <Plus size={17} />
                Upload image
                <input
                  type="file"
                  accept="image/*"
                  onChange={upload}
                  className="hidden"
                />
              </label>
              <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {media?.map((item) => (
                  <div
                    key={item._id}
                    className="overflow-hidden rounded-xl border"
                  >
                    <img
                      src={item.url}
                      alt={item.name}
                      className="aspect-video w-full object-cover"
                    />
                    <div className="p-3">
                      <p className="truncate text-sm font-bold">{item.name}</p>
                      <button
                        onClick={() => navigator.clipboard.writeText(item.url)}
                        className="mt-2 text-xs font-bold text-cobalt"
                      >
                        Copy URL
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          )}
          {tab === "inbox" && (
            <Panel
              title="Enquiries"
              description="Messages submitted through the public website."
            >
              {!secret ? (
                <p className="text-sm text-slate-500">
                  Enter the admin secret in the sidebar to open the inbox.
                </p>
              ) : (
                <div className="space-y-3">
                  {enquiries?.map((item) => (
                    <article key={item._id} className="rounded-xl border p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-extrabold">{item.name}</p>
                          <a
                            href={`mailto:${item.email}`}
                            className="text-sm text-cobalt"
                          >
                            {item.email}
                          </a>
                        </div>
                        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-cobalt">
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                        {item.message}
                      </p>
                    </article>
                  ))}
                  {enquiries && !enquiries.length && (
                    <p className="text-sm text-slate-500">No enquiries yet.</p>
                  )}
                </div>
              )}
            </Panel>
          )}
        </div>
      </main>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <p className="text-sm font-bold text-slate-400">{label}</p>
      <p className="mt-2 text-4xl font-extrabold">{value}</p>
    </div>
  );
}
function Collection({
  title,
  add,
  children,
}: {
  title: string;
  add: () => void;
  children: React.ReactNode;
}) {
  return (
    <Panel title={title}>
      <button onClick={add} className="btn-primary mb-5">
        <Plus size={17} />
        Add item
      </button>
      <div className="grid gap-5 lg:grid-cols-2">{children}</div>
    </Panel>
  );
}
function Card({
  children,
  remove,
}: {
  children: React.ReactNode;
  remove: () => void;
}) {
  return (
    <div className="relative space-y-4 rounded-2xl border border-slate-200 p-5">
      <button
        onClick={remove}
        className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-red-50 text-red-600"
        aria-label="Delete"
      >
        <Trash2 size={16} />
      </button>
      <div className="pr-12">{children}</div>
    </div>
  );
}

export default function AdminPage() {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!url)
    return (
      <div className="grid min-h-screen place-items-center">
        Convex is not configured.
      </div>
    );
  return (
    <ConvexProvider client={new ConvexReactClient(url)}>
      <Cms />
    </ConvexProvider>
  );
}
