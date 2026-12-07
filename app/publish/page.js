"use client";

import { useState } from "react";
import Link from "next/link";
import { CATEGORIES } from "../../lib/apps";
import { submitApp, supabaseConfigured } from "../../lib/supabase";

const PLATFORMS = ["Android", "Web", "Android + Web", "Windows", "Other"];

export default function PublishPage() {
  const [form, setForm] = useState({
    name: "",
    tagline: "",
    description: "",
    how_it_works: "",
    use_case: "",
    advantages: "",
    developer_name: "",
    contact_email: "",
    category: "Tools",
    platform: "Android",
    version: "",
    download_url: "",
    icon_url: "",
  });
  const [state, setState] = useState("idle");
  const [error, setError] = useState("");

  function set(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.download_url.startsWith("https://")) {
      setError("Download link must start with https://");
      return;
    }
    if (form.icon_url && !form.icon_url.startsWith("https://")) {
      setError("Icon link must start with https://");
      return;
    }
    setState("sending");
    try {
      await submitApp({
        ...form,
        version: form.version || null,
        icon_url: form.icon_url || null,
      });
      setState("done");
    } catch (err) {
      setState("idle");
      setError(
        "Submission failed. Please check every field (links must be https, text must not be too short) and try again."
      );
    }
  }

  if (state === "done") {
    return (
      <main className="page prose">
        <h1>App submitted for review</h1>
        <div className="success">
          Thank you. Your app is now <strong>pending review</strong> by Riyan
          Ghouri. It will appear publicly on Riyan Apps only after it is
          approved. This review keeps spam and harmful apps out of the store.
        </div>
        <p>
          <Link href="/">Back to the store</Link>
        </p>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="prose">
        <h1>Publish your app</h1>
        <p>
          Anyone can publish an app on Riyan Apps — free. Fill this form with
          your app&apos;s details and a download/open link (we do not host APK
          files; link to your own https download page).
        </p>
        <div className="notice">
          <strong>Honest review step:</strong> your submission goes to review
          first and appears publicly only after approval by Riyan Ghouri.
          Please read the <Link href="/guidelines">publishing guidelines</Link>{" "}
          before submitting.
        </div>
        {!supabaseConfigured() && (
          <div className="error" style={{ marginTop: 16 }}>
            Publishing is temporarily not configured on this deployment. You
            can still submit by opening an issue on{" "}
            <a href="https://github.com/Riyanghouri353/riyan-apps/issues">
              GitHub
            </a>
            .
          </div>
        )}
      </div>

      <form className="form" onSubmit={onSubmit} style={{ marginTop: 24 }}>
        <label>
          App name
          <input required minLength={2} maxLength={60} value={form.name}
            onChange={(e) => set("name", e.target.value)} placeholder="My App" />
        </label>
        <label>
          Short tagline
          <input required minLength={5} maxLength={120} value={form.tagline}
            onChange={(e) => set("tagline", e.target.value)}
            placeholder="One clear line about your app" />
        </label>
        <label>
          Description
          <textarea required minLength={20} maxLength={2000} value={form.description}
            onChange={(e) => set("description", e.target.value)}
            placeholder="What is this app, in plain words?" />
        </label>
        <label>
          How it works
          <textarea required minLength={10} maxLength={1000} value={form.how_it_works}
            onChange={(e) => set("how_it_works", e.target.value)}
            placeholder="Step by step: how does a user use it?" />
        </label>
        <label>
          What it is used for
          <textarea required minLength={10} maxLength={1000} value={form.use_case}
            onChange={(e) => set("use_case", e.target.value)}
            placeholder="Who is it for, and what problem does it solve?" />
        </label>
        <label>
          Advantages
          <textarea required minLength={10} maxLength={1000} value={form.advantages}
            onChange={(e) => set("advantages", e.target.value)}
            placeholder="Why should someone choose your app?" />
        </label>
        <label>
          Developer name
          <input required minLength={2} maxLength={60} value={form.developer_name}
            onChange={(e) => set("developer_name", e.target.value)} />
        </label>
        <label>
          Contact email (private — never shown publicly)
          <input required type="email" maxLength={120} value={form.contact_email}
            onChange={(e) => set("contact_email", e.target.value)} />
        </label>
        <label>
          Category
          <select value={form.category} onChange={(e) => set("category", e.target.value)}>
            {CATEGORIES.filter((c) => c !== "All").map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Platform
          <select value={form.platform} onChange={(e) => set("platform", e.target.value)}>
            {PLATFORMS.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </label>
        <label>
          Version (optional)
          <input maxLength={30} value={form.version}
            onChange={(e) => set("version", e.target.value)} placeholder="1.0.0" />
        </label>
        <label>
          Download / open link (https)
          <input required type="url" maxLength={500} value={form.download_url}
            onChange={(e) => set("download_url", e.target.value)}
            placeholder="https://your-site.example/download" />
        </label>
        <label>
          Icon image link (optional, https)
          <input type="url" maxLength={500} value={form.icon_url}
            onChange={(e) => set("icon_url", e.target.value)}
            placeholder="https://your-site.example/icon.png" />
        </label>

        {error && <div className="error">{error}</div>}
        <button className="primary-btn" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Submitting…" : "Submit app for review"}
        </button>
      </form>
    </main>
  );
}
