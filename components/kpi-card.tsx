import { BorderBeam } from "./magicui/border-beam";
import { NumberTicker } from "./magicui/number-ticker";
import { formatTRY } from "@/lib/format";

export function KpiCard({
  title,
  value,
  isCount = false,
  sub,
}: {
  title: string;
  value: number;
  isCount?: boolean;
  sub?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl border bg-white p-5 shadow-sm dark:bg-zinc-950">
      <p className="text-sm text-zinc-500">{title}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums">
        {isCount ? <NumberTicker value={value} /> : formatTRY(value)}
      </p>
      {sub && <p className="mt-1 text-xs text-zinc-400">{sub}</p>}
      <BorderBeam size={100} duration={7} />
    </div>
  );
}

export function KpiSkeleton() {
  return <div className="h-[104px] animate-pulse rounded-xl border bg-zinc-100 dark:bg-zinc-900" />;
}
