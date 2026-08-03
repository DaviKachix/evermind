"use client";

import { ConvexProvider, ConvexReactClient, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { defaultContent, type SiteContent } from "@/lib/content";
import {
  About,
  Contact,
  Footer,
  Hero,
  Process,
  Services,
  Team,
  Work,
} from "./sections";
import { Navigation } from "./navigation";
import { ScrollProgress } from "./scroll-progress";
import { SmartBrief } from "./smart-brief";

function PageSections({ content }: { content: SiteContent }) {
  return (
    <>
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero content={content} />
        <About content={content} />
        <Services content={content} />
        <Work content={content} />
        <div id="process">
          <Process />
        </div>
        <SmartBrief />
        <Team content={content} />
        <Contact content={content} />
      </main>
      <Footer content={content} />
    </>
  );
}

function LiveSite() {
  const content = useQuery(api.site.get) as SiteContent | null | undefined;
  return <PageSections content={content ?? defaultContent} />;
}

export function Site() {
  const url = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!url) return <PageSections content={defaultContent} />;
  return (
    <ConvexProvider client={new ConvexReactClient(url)}>
      <LiveSite />
    </ConvexProvider>
  );
}
