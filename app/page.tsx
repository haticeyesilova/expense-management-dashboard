import { Suspense } from "react";
import { KpiCard } from "@/components/kpi-card";
import { CategoryPie, MonthlyBar } from "@/components/charts";
import { Filters } from "@/components/filters";
import { ExpenseForm } from "@/components/expense-form";
import { ExpenseTable } from "@/components/expense-table";
import { BudgetProgress } from "@/components/budget-progress";
import { CsvImport } from "@/components/csv-import";
import { CATEGORY_LABELS, formatTRY } from "@/lib/format";
import { headers } from "next/headers";
import type { Expense, Summary } from "@/lib/types";

export const dynamic = "force-dynamic";

async function getData(month: string, category: string, q: string) {
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? "http";
  const base = process.env.NEXT_PUBLIC_BASE_URL ?? `${proto}://${host}`;
  const params = new URLSearchParams({ month, ...(category ? { category } : {}), ...(q ? { q } : {}) });
  const [expensesRes, summaryRes] = await Promise.all([
    fetch(`${base}/api/expenses?${params}`, { cache: "no-store" }),
    fetch(`${base}/api/expenses/summary?month=${month}`, { cache: "no-store" }),
  ]);
  if (!expensesRes.ok || !summaryRes.ok) throw new Error("Veri alınamadı");
  return { expenses: (await expensesRes.json()) as Expense[], summary: (await summaryRes.json()) as Summary };
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string; category?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const month = sp.month ?? "2026-09";
  const category = sp.category ?? "";
  const q = sp.q ?? "";
  const { expenses, summary } = await getData(month, category, q);
  const topLabel = summary.topCategory ? (CATEGORY_LABELS[summary.topCategory.category] ?? summary.topCategory.category) : "—";

  return (
    <main className="mx-auto max-w-6xl space-y-6 p-6">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">💸 Finans Paneli</h1>
        <div className="flex items-center gap-2">
          <CsvImport />
          <ExpenseForm />
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <KpiCard title="Toplam" value={summary.total} sub={formatTRY(summary.avgDaily) + " / gün"} />
        <KpiCard title="İşlem" value={summary.count} isCount sub={`${month} ayı`} />
        <KpiCard title="En Büyük Kategori" value={summary.topCategory?.total ?? 0} sub={topLabel} />
        <KpiCard title="Günlük Ortalama" value={summary.avgDaily} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-white p-5 md:col-span-2 dark:bg-zinc-950">
          <h3 className="mb-2 font-semibold">Aylık Trend (son 6 ay)</h3>
          <MonthlyBar data={summary.byMonth} />
        </div>
        <div className="rounded-xl border bg-white p-5 dark:bg-zinc-950">
          <h3 className="mb-2 font-semibold">Kategori Dağılımı</h3>
          <CategoryPie data={summary.byCategory} />
        </div>
      </div>

      <Suspense fallback={<div className="h-10 animate-pulse rounded-lg bg-zinc-100" />}>
        <Filters />
      </Suspense>
      <ExpenseTable expenses={expenses} />
      <BudgetProgress byCategory={summary.byCategory} />
    </main>
  );
}
