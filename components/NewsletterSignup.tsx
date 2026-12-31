"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

export default function NewsletterSignup({
  title = "Get the best stories",
  description = "A considered selection of new articles and ideas, delivered occasionally.",
}: { title?: string; description?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setMessage("Successfully subscribed to our newsletter!");
        setEmail("");

        setTimeout(() => {
          setStatus("idle");
          setMessage("");
        }, 3000);
      } else if (data.status === "already_subscribed") {
        setStatus("success");
        setMessage("You're already subscribed!");
        setEmail("");

        setTimeout(() => {
          setStatus("idle");
          setMessage("");
        }, 3000);
      } else {
        setStatus("error");
        setMessage(data.error || "Failed to subscribe");
      }
    } catch (error) {
      setStatus("error");
      setMessage("An error occurred. Please try again.");
    }
  };

  return (
      <div>
        <h2 className="text-sm font-semibold text-slate-950">{title}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">{description}</p>

        {status === "success" && (
          <div role="status" className="mt-4 rounded-lg bg-green-50 p-3 text-sm text-green-800">
            {message}
          </div>
        )}

        {status === "error" && (
          <div role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-800">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-label="Email address for newsletter"
            className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
            required
          />
          <button
            type="submit"
            disabled={status === "loading"}
            aria-label="Subscribe to newsletter"
            className="inline-flex min-h-10 items-center justify-center rounded-lg bg-slate-950 px-4 py-2 font-semibold text-white transition hover:bg-slate-800 disabled:opacity-50"
          >
            {status === "loading" ? "..." : <Mail className="h-5 w-5" />}
          </button>
        </form>
    </div>
  );
}
