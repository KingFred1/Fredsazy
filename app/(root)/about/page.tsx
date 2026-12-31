import React from "react";
import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/lib/live";
import { SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "About Fredsazy",
  description: "Learn about Fredsazy and our practical coverage of technology, software engineering, and product strategy.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const { data } = await sanityFetch({ query: SITE_SETTINGS_QUERY, params: {} });
  const settings = data as {
    aboutTitle?: string;
    aboutDescription?: string;
    aboutTopics?: string[];
    aboutWhyTitle?: string;
    aboutWhyDescription?: string;
  } | null;

  return (
    <main className="section_container py-20">
      <div className="mx-auto max-w-5xl space-y-8">
        <p className="text-14-normal uppercase tracking-[0.35em] text-slate-500">About Fredsazy</p>
        <h1 className="text-5xl font-extrabold tracking-tight text-slate-950 sm:text-6xl">
          {settings?.aboutTitle || "Practical engineering insights that help you ship better products."}
        </h1>
        <p className="text-lg leading-8 text-slate-600">
          {settings?.aboutDescription || "Fredsazy is an independent publication covering modern software craftsmanship, architecture decisions, emerging technology, and the thinking behind developer tools. Every story is written for curious readers who want practical guidance, informed perspectives, and ideas they can use."}
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
            <h2 className="text-2xl font-semibold text-slate-950">What I write about</h2>
            <ul className="mt-5 space-y-4 text-slate-600">
              {(settings?.aboutTopics?.length ? settings.aboutTopics : ["Software architecture and systems design", "Developer tooling and productivity", "Product decisions and engineering strategy", "Career growth for engineers and technical leaders"]).map((topic) => <li key={topic}>• {topic}</li>)}
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-950">{settings?.aboutWhyTitle || "Why Fredsazy"}</h2>
            <p className="mt-5 text-slate-600 leading-7">
              {settings?.aboutWhyDescription || "This site is built for readers who prefer a clear, modern voice over noise. Every article is curated to be practical, thoughtful, and rooted in real development experience."}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
