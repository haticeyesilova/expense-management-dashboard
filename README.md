# 03 — Finans / Expense Management Dashboard

Kişisel/küçük ekip harcama takibi: harcama CRUD, ay + kategori + arama filtresi (URL-state),
SQL aggregate özet (SUM/COUNT/GROUP BY/DATE_TRUNC), Recharts Pie + Bar, Magic UI border-beam
KPI kartları, tr-TR para formatı, bütçe progress (bonus), CSV import (bonus).

## Kurulum

```bash
npm install
copy example.env .env.local   # Windows — DATABASE_URL içini doldur
npm run db:schema
npm run db:seed
npm run dev
```

Tarayıcı: http://localhost:3000

## API

| Metod | Yol | Açıklama |
|---|---|---|
| GET | `/api/expenses?month=&category=&q=&limit=` | Filtreli liste (yeniden eskiye, max 100) |
| POST | `/api/expenses` | Yeni harcama (geçersizde 400) |
| DELETE | `/api/expenses/:id` | Silme (yoksa 404, 204 döner) |
| GET | `/api/expenses/summary?month=` | total, count, avgDaily, topCategory, byCategory, byMonth |

Kategoriler: `gida | kira | ulasim | faturalar | eglence | saglik | diger`

## CSV import formatı

`başlık;tutar;kategori;YYYY-MM-DD` — örn: `Migros;1250.50;gida;2026-09-14`
