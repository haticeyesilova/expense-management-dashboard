import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function GET(req: NextRequest) {
  const month = req.nextUrl.searchParams.get("month") ?? "2026-09"; // YYYY-MM
  const firstDay = `${month}-01`;

  const [totals, byCategory, byMonth] = await Promise.all([
    pool.query(
      `SELECT COALESCE(SUM(amount),0) AS total,
              COUNT(*) AS count
       FROM expenses
       WHERE to_char(spent_on,'YYYY-MM') = $1`,
      [month]
    ),
    pool.query(
      `SELECT category, SUM(amount) AS total, COUNT(*) AS count
       FROM expenses
       WHERE to_char(spent_on,'YYYY-MM') = $1
       GROUP BY category ORDER BY total DESC`,
      [month]
    ),
    pool.query(
      `SELECT to_char(date_trunc('month', spent_on),'YYYY-MM') AS month,
              SUM(amount) AS total
       FROM expenses
       WHERE spent_on >= date_trunc('month', $1::date) - interval '5 months'
       GROUP BY 1 ORDER BY 1`,
      [firstDay]
    ),
  ]);

  const total = Number(totals.rows[0].total);
  const count = Number(totals.rows[0].count);
  const daysInMonth = new Date(Number(month.slice(0, 4)), Number(month.slice(5, 7)), 0).getDate();

  return NextResponse.json({
    month,
    total,
    count,
    avgDaily: count === 0 ? 0 : total / daysInMonth,
    topCategory: byCategory.rows[0]
      ? { category: byCategory.rows[0].category, total: Number(byCategory.rows[0].total) }
      : null,
    byCategory: byCategory.rows.map((r) => ({
      category: r.category,
      total: Number(r.total),
      count: Number(r.count),
    })),
    byMonth: byMonth.rows.map((r) => ({ month: r.month, total: Number(r.total) })),
  });
}
