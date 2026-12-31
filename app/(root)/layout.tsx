import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { sanityFetch } from "@/sanity/lib/live";
import { SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export default async function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
    const { data } = await sanityFetch({ query: SITE_SETTINGS_QUERY, params: {} });
    const settings = data as { siteName?: string } | null;
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar siteName={settings?.siteName || "Fredsazy"} />
            <main className="flex-1 font-work-sans">
                {children}
            </main>
            <Footer />
        </div>
    )
}