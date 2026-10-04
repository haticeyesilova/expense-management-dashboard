CREATE TABLE IF NOT EXISTS expenses (
  id         SERIAL PRIMARY KEY,
  title      TEXT NOT NULL,
  amount     NUMERIC(12, 2) NOT NULL CHECK (amount > 0),
  category   VARCHAR(30) NOT NULL DEFAULT 'diger',
  spent_on   DATE NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_expenses_spent_on ON expenses (spent_on DESC);
CREATE INDEX IF NOT EXISTS idx_expenses_category ON expenses (category);
