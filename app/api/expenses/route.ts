import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

const CATS = ["gida", "kira", "ulasim", "faturalar", "eglence", "saglik", "diger"];

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const month = sp.get("month") || null;
  const category = sp.get("category") || null;
  const q = sp.get("q") || null;
  const limit = Math.min(Number(sp.get("limit") ?? 100), 100);

  const { rows } = await pool.query(
    `SELECT id, title, amount, category, spent_on, created_at
     FROM expenses
     WHERE ($1::text IS NULL OR to_char(spent_on, 'YYYY-MM') = $1)
       AND ($2::text IS NULL OR category = $2)
       AND ($3::text IS NULL OR title ILIKE '%' || $3 || '%')
     ORDER BY spent_on DESC, id DESC
     LIMIT $4`,
    [month, category, q, limit]
  );
  return NextResponse.json(rows);
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const title = String(body?.title ?? "").trim();
  const amount = Number(body?.amount);
  const category = String(body?.category ?? "diger");
  const spent_on = String(body?.spent_on ?? "");

  if (!title) return NextResponse.json({ error: "Başlık zorunlu" }, { status: 400 });
  if (!Number.isFinite(amount) || amount <= 0)
    return NextResponse.json({ error: "Tutar pozitif sayı olmalı" }, { status: 400 });
  if (!CATS.includes(category)) return NextResponse.json({ error: "Geçersiz kategori" }, { status: 400 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(spent_on))
    return NextResponse.json({ error: "Tarih YYYY-MM-DD olmalı" }, { status: 400 });

  const { rows } = await pool.query(
    `INSERT INTO expenses (title, amount, category, spent_on) VALUES ($1, $2, $3, $4) RETURNING *`,
    [title, amount.toFixed(2), category, spent_on]
  );
  return NextResponse.json(rows[0], { status: 201 });
}
