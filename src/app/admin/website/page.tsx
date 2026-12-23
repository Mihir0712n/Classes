"use client";

import React, { useState } from "react";
import { CheckCircle2, Plus, Save, Trash2 } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { useDemoData } from "@/components/common/DemoDataProvider";
import type { WebsiteContent } from "@/types";

export default function AdminWebsitePage() {
  const {
    state,
    updateWebsiteContent,
    addTestimonial,
    deleteTestimonial,
    addAchievement,
    deleteAchievement,
  } = useDemoData();

  const [site, setSite] = useState<WebsiteContent>(state.website);
  const [saved, setSaved] = useState(false);

  const [newTm, setNewTm] = useState({
    name: "",
    role: "",
    context: "",
    quote: "",
    type: "Student" as "Student" | "Parent",
  });

  const [newAch, setNewAch] = useState({
    title: "",
    metric: "",
    description: "",
    year: "2026",
  });

  const handleSaveSite = (e: React.FormEvent) => {
    e.preventDefault();
    updateWebsiteContent(site);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleAddTm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTm.name.trim() || !newTm.quote.trim()) return;
    addTestimonial({ ...newTm, rating: 5 });
    setNewTm({ name: "", role: "", context: "", quote: "", type: "Student" });
  };

  const handleAddAch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAch.title.trim() || !newAch.metric.trim()) return;
    addAchievement(newAch);
    setNewAch({ title: "", metric: "", description: "", year: "2026" });
  };

  return (
    <AdminShell
      title="Website Management"
      subtitle="Edit homepage hero, about copy, contact details, testimonials, and achievements live"
    >
      <form onSubmit={handleSaveSite} className="vc-card space-y-5 p-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-base font-extrabold text-navy">
            Homepage, About &amp; Contact Content
          </h2>
          {saved && (
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
              <CheckCircle2 className="h-4 w-4" />
              Live Updated
            </span>
          )}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="vc-label">Institute Name</label>
            <input
              value={site.instituteName}
              onChange={(e) => setSite({ ...site, instituteName: e.target.value })}
              className="vc-input"
            />
          </div>
          <div>
            <label className="vc-label">Tagline</label>
            <input
              value={site.tagline}
              onChange={(e) => setSite({ ...site, tagline: e.target.value })}
              className="vc-input"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="vc-label">Hero Headline</label>
            <input
              value={site.heroHeadline}
              onChange={(e) => setSite({ ...site, heroHeadline: e.target.value })}
              className="vc-input"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="vc-label">Hero Description</label>
            <textarea
              rows={2}
              value={site.heroDescription}
              onChange={(e) => setSite({ ...site, heroDescription: e.target.value })}
              className="vc-input"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="vc-label">About Intro</label>
            <textarea
              rows={2}
              value={site.aboutIntro}
              onChange={(e) => setSite({ ...site, aboutIntro: e.target.value })}
              className="vc-input"
            />
          </div>
          <div>
            <label className="vc-label">Mission</label>
            <textarea
              rows={2}
              value={site.mission}
              onChange={(e) => setSite({ ...site, mission: e.target.value })}
              className="vc-input"
            />
          </div>
          <div>
            <label className="vc-label">Vision</label>
            <textarea
              rows={2}
              value={site.vision}
              onChange={(e) => setSite({ ...site, vision: e.target.value })}
              className="vc-input"
            />
          </div>
          <div>
            <label className="vc-label">Contact Phone</label>
            <input
              value={site.phone}
              onChange={(e) => setSite({ ...site, phone: e.target.value })}
              className="vc-input"
            />
          </div>
          <div>
            <label className="vc-label">Contact Email</label>
            <input
              value={site.email}
              onChange={(e) => setSite({ ...site, email: e.target.value })}
              className="vc-input"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="vc-label">Address Line 1 &amp; 2</label>
            <div className="grid gap-3 sm:grid-cols-2">
              <input
                value={site.addressLine1}
                onChange={(e) => setSite({ ...site, addressLine1: e.target.value })}
                className="vc-input"
              />
              <input
                value={site.addressLine2}
                onChange={(e) => setSite({ ...site, addressLine2: e.target.value })}
                className="vc-input"
              />
            </div>
          </div>
        </div>

        <button type="submit" className="vc-btn-primary">
          <Save className="h-4 w-4" />
          Save Website Content
        </button>
      </form>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* Testimonials Manager */}
        <div className="vc-card p-6">
          <h2 className="text-base font-extrabold text-navy">Testimonials</h2>
          <form onSubmit={handleAddTm} className="mt-4 space-y-2.5 rounded-2xl bg-canvas p-4">
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                placeholder="Name"
                value={newTm.name}
                onChange={(e) => setNewTm({ ...newTm, name: e.target.value })}
                className="vc-input"
              />
              <input
                placeholder="Role (e.g. Student / Parent)"
                value={newTm.role}
                onChange={(e) => setNewTm({ ...newTm, role: e.target.value })}
                className="vc-input"
              />
            </div>
            <input
              placeholder="Context (e.g. Class 12 Science)"
              value={newTm.context}
              onChange={(e) => setNewTm({ ...newTm, context: e.target.value })}
              className="vc-input"
            />
            <textarea
              rows={2}
              placeholder="Testimonial quote..."
              value={newTm.quote}
              onChange={(e) => setNewTm({ ...newTm, quote: e.target.value })}
              className="vc-input"
            />
            <button type="submit" className="vc-btn-royal w-full py-2 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Add Testimonial
            </button>
          </form>

          <div className="mt-4 space-y-2.5">
            {state.testimonials.map((t) => (
              <div
                key={t.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-3 text-xs"
              >
                <div>
                  <p className="font-bold text-navy">{t.name}</p>
                  <p className="text-ink-muted">{t.quote}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteTestimonial(t.id)}
                  className="rounded-lg p-1 text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Manager */}
        <div className="vc-card p-6">
          <h2 className="text-base font-extrabold text-navy">Achievements</h2>
          <form onSubmit={handleAddAch} className="mt-4 space-y-2.5 rounded-2xl bg-canvas p-4">
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                placeholder="Title"
                value={newAch.title}
                onChange={(e) => setNewAch({ ...newAch, title: e.target.value })}
                className="vc-input"
              />
              <input
                placeholder="Metric (e.g. 98.4%)"
                value={newAch.metric}
                onChange={(e) => setNewAch({ ...newAch, metric: e.target.value })}
                className="vc-input"
              />
            </div>
            <input
              placeholder="Description"
              value={newAch.description}
              onChange={(e) => setNewAch({ ...newAch, description: e.target.value })}
              className="vc-input"
            />
            <button type="submit" className="vc-btn-royal w-full py-2 text-xs">
              <Plus className="h-3.5 w-3.5" />
              Add Achievement
            </button>
          </form>

          <div className="mt-4 space-y-2.5">
            {state.achievements.map((a) => (
              <div
                key={a.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-slate-200 p-3 text-xs"
              >
                <div>
                  <p className="font-bold text-navy">
                    {a.metric} — {a.title}
                  </p>
                  <p className="text-ink-muted">{a.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => deleteAchievement(a.id)}
                  className="rounded-lg p-1 text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AdminShell>
  );
}
