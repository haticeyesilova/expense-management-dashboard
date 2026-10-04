"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { CATEGORIES, CATEGORY_LABELS } from "@/lib/format";

export function Filters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  function setParam(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    router.push(`${pathname}?${params.toString()}`);
  }

  return (
    <div className="flex flex-wrap gap-2">
      <input
        placeholder="Ara..."
        defaultValue={searchParams.get("q") ?? ""}
        onChange={(e) => setParam("q", e.target.value)}
        className="rounded-lg border px-3 py-2 text-sm"
      />
      <select
        defaultValue={searchParams.get("category") ?? ""}
        onChange={(e) => setParam("category", e.target.value)}
        className="rounded-lg border px-3 py-2 text-sm"
      >
        <option value="">Tümü</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>
        ))}
      </select>
      <input
        type="month"
        defaultValue={searchParams.get("month") ?? "2026-09"}
        onChange={(e) => setParam("month", e.target.value)}
        className="rounded-lg border px-3 py-2 text-sm"
      />
      <button
        onClick={() => router.push(pathname)}
        className="rounded-lg border px-3 py-2 text-sm text-zinc-500 hover:bg-zinc-100"
      >
        Temizle
      </button>
    </div>
  );
}
