"use client";
import { useRouter } from "next/navigation";
import { formatTRY, formatDateTR, CATEGORY_LABELS } from "@/lib/format";
import type { Expense } from "@/lib/types";

export function ExpenseTable({ expenses }: { expenses: Expense[] }) {
  const router = useRouter();

  async function remove(id: number) {
    if (!confirm("Silinsin mi?")) return;
    await fetch(`/api/expenses/${id}`, { method: "DELETE" });
    router.refresh();
  }

  if (expenses.length === 0) {
    return <div className="rounded-xl border p-8 text-center text-sm text-zinc-500">Bu ay harcama yok. İlk harcamayı ekleyin.</div>;
  }

  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="w-full text-sm">
        <thead className="bg-zinc-50 text-left text-zinc-500 dark:bg-zinc-900">
          <tr>
            <th className="px-4 py-2">Başlık</th>
            <th className="px-4 py-2">Kategori</th>
            <th className="px-4 py-2 text-right">Tutar</th>
            <th className="px-4 py-2">Tarih</th>
            <th className="px-4 py-2" />
          </tr>
        </thead>
        <tbody>
          {expenses.map((e) => (
            <tr key={e.id} className="border-t">
              <td className="px-4 py-2 font-medium">{e.title}</td>
              <td className="px-4 py-2">
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs dark:bg-zinc-800">
                  {CATEGORY_LABELS[e.category] ?? e.category}
                </span>
              </td>
              <td className="px-4 py-2 text-right font-semibold tabular-nums">{formatTRY(e.amount)}</td>
              <td className="px-4 py-2 text-zinc-500">{formatDateTR(String(e.spent_on).slice(0, 10))}</td>
              <td className="px-4 py-2 text-right">
                <button onClick={() => remove(e.id)} className="rounded-lg px-2 py-1 hover:bg-red-50" title="Sil">🗑</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
