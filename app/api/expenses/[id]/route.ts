import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { rows } = await pool.query(`DELETE FROM expenses WHERE id = $1 RETURNING id`, [Number(id)]);
  if (rows.length === 0) return NextResponse.json({ error: "Bulunamadı" }, { status: 404 });
  return new NextResponse(null, { status: 204 });
}
