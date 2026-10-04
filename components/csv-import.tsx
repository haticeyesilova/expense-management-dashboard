"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function CsvImport() {
  const router = useRouter();
  const [msg, setMsg] = useState("");

  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    const text = await f.text();
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    let ok = 0;
    for (const line of lines.slice(0, 200)) {
      const [title, amount, category, spent_on] = line.split(/[;,]/).map((s) => s.trim());
      if (!title || !amount || !spent_on) continue;
      const res = await fetch("/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, amount: Number(amount), category: category || "diger", spent_on }),
      });
      if (res.ok) ok++;
    }
    setMsg(`${ok} satır içe aktarıldı.`);
    router.refresh();
  }

  return (
    <label className="cursor-pointer rounded-lg border px-3 py-2 text-sm hover:bg-zinc-100">
      CSV Yükle
      <input type="file" accept=".csv" className="hidden" onChange={onFile} />
      {msg && <span className="ml-2 text-xs text-green-600">{msg}</span>}
    </label>
  );
}
