"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShimmerButton } from "./magicui/shimmer-button";
import { CATEGORIES, CATEGORY_LABELS } from "@/lib/format";

export function ExpenseForm() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ title: "", amount: "", category: "gida", spent_on: "2026-09-24" });

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    const res = await fetch("/api/expenses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, amount: Number(form.amount) }),
    });
    if (!res.ok) {
      const j = await res.json().catch(() => ({}));
      setError(j.error ?? "Kaydedilemedi");
      setSaving(false);
      return;
    }
    setOpen(false);
    setForm({ title: "", amount: "", category: "gida", spent_on: "2026-09-24" });
    setSaving(false);
    router.refresh();
  }

  return (
    <>
      <ShimmerButton onClick={() => setOpen(true)}>+ Harcama Ekle</ShimmerButton>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <form onSubmit={submit} className="w-full max-w-md space-y-3 rounded-xl bg-white p-6 dark:bg-zinc-950">
            <h2 className="text-lg font-bold">Yeni Harcama</h2>
            <input required placeholder="Başlık (örn. Migros)" value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-lg border px-3 py-2 text-sm" />
            <input required type="number" min="0.01" step="0.01" placeholder="Tutar"
              value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className="w-full rounded-lg border px-3 py-2 text-sm" />
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full rounded-lg border px-3 py-2 text-sm">
              {CATEGORIES.map((c) => <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>)}
            </select>
            <input required type="date" value={form.spent_on}
              onChange={(e) => setForm({ ...form, spent_on: e.target.value })}
              className="w-full rounded-lg border px-3 py-2 text-sm" />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setOpen(false)} className="rounded-lg border px-4 py-2 text-sm">Vazgeç</button>
              <button disabled={saving} className="rounded-lg bg-zinc-900 px-4 py-2 text-sm text-white disabled:opacity-50">
                {saving ? "Kaydediliyor..." : "Kaydet"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
