export type Expense = {
  id: number;
  title: string;
  amount: string; // NUMERIC string gelir
  category: string;
  spent_on: string;
  created_at: string;
};

export type Summary = {
  month: string;
  total: number;
  count: number;
  avgDaily: number;
  topCategory: { category: string; total: number; count: number } | null;
  byCategory: { category: string; total: number; count: number }[];
  byMonth: { month: string; total: number }[];
};
