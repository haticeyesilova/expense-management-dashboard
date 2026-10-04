import { BUDGETS, CATEGORY_LABELS, formatTRY } from "@/lib/format";

export function BudgetProgress({ byCategory }: { byCategory: { category: string; total: number }[] }) {
  const spent = new Map(byCategory.map((r) => [r.category, r.total]));
  return (
    <div className="rounded-xl border bg-white p-5 dark:bg-zinc-950">
      <h3 className="mb-3 font-semibold">Bütçe Limitleri</h3>
      <div className="space-y-3">
        {Object.entries(BUDGETS).map(([cat, limit]) => {
          const s = spent.get(cat) ?? 0;
          const pct = Math.min(100, (s / limit) * 100);
          const over = s > limit;
          return (
            <div key={cat}>
              <div className="mb-1 flex justify-between text-xs">
                <span>{CATEGORY_LABELS[cat]}</span>
                <span className="tabular-nums">{formatTRY(s)} / {formatTRY(limit)}</span>
              </div>
              <div className="h-2 rounded bg-zinc-100 dark:bg-zinc-800">
                <div className={`h-2 rounded ${over ? "bg-red-500" : "bg-blue-500"}`} style={{ width: `${pct}%` }} />
              </div>
              {over && <p className="mt-0.5 text-xs text-red-500">Limit aşıldı!</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
