import { getDb } from "../db/client";
import { generateId } from "../lib/id";

export type LeftoverStatus = "active" | "eaten" | "tossed";

export type Leftover = {
  id: string;
  title: string;
  category: string;
  added_at: string;
  use_by_at: string;
  status: LeftoverStatus;
  resolved_at: string | null;
};

export async function listActive(): Promise<Leftover[]> {
  const db = await getDb();
  return db.getAllAsync<Leftover>(
    "SELECT * FROM leftovers WHERE status = 'active' ORDER BY use_by_at ASC;"
  );
}

export async function listHistory(limit = 50): Promise<Leftover[]> {
  const db = await getDb();
  return db.getAllAsync<Leftover>(
    "SELECT * FROM leftovers WHERE status != 'active' ORDER BY resolved_at DESC LIMIT ?;",
    [limit]
  );
}

export async function countByStatus(): Promise<{ eaten: number; tossed: number }> {
  const db = await getDb();
  const rows = await db.getAllAsync<{ status: LeftoverStatus; count: number }>(
    "SELECT status, COUNT(*) as count FROM leftovers WHERE status != 'active' GROUP BY status;"
  );
  const result = { eaten: 0, tossed: 0 };
  for (const row of rows) {
    if (row.status === "eaten") result.eaten = row.count;
    if (row.status === "tossed") result.tossed = row.count;
  }
  return result;
}

export async function countAddedPerDay(days = 7): Promise<{ label: string; value: number }[]> {
  const db = await getDb();
  const since = new Date(Date.now() - (days - 1) * 24 * 60 * 60 * 1000);
  since.setHours(0, 0, 0, 0);
  const rows = await db.getAllAsync<{ day: string; count: number }>(
    `SELECT substr(added_at, 1, 10) as day, COUNT(*) as count
     FROM leftovers
     WHERE added_at >= ?
     GROUP BY day;`,
    [since.toISOString()]
  );

  const result: { label: string; value: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = d.toISOString().slice(0, 10);
    const found = rows.find((r) => r.day === key);
    result.push({ label: d.toLocaleDateString(undefined, { weekday: "narrow" }), value: found?.count ?? 0 });
  }
  return result;
}

export async function addLeftover(params: {
  title: string;
  category: string;
  shelfLifeDays: number;
}): Promise<Leftover> {
  const db = await getDb();
  const now = new Date();
  const leftover: Leftover = {
    id: generateId(),
    title: params.title,
    category: params.category,
    added_at: now.toISOString(),
    use_by_at: new Date(now.getTime() + params.shelfLifeDays * 24 * 60 * 60 * 1000).toISOString(),
    status: "active",
    resolved_at: null,
  };
  await db.runAsync(
    `INSERT INTO leftovers (id, title, category, added_at, use_by_at, status, resolved_at)
     VALUES (?, ?, ?, ?, ?, ?, ?);`,
    [
      leftover.id,
      leftover.title,
      leftover.category,
      leftover.added_at,
      leftover.use_by_at,
      leftover.status,
      leftover.resolved_at,
    ]
  );
  return leftover;
}

export async function resolveLeftover(id: string, status: "eaten" | "tossed"): Promise<void> {
  const db = await getDb();
  await db.runAsync("UPDATE leftovers SET status = ?, resolved_at = ? WHERE id = ?;", [
    status,
    new Date().toISOString(),
    id,
  ]);
}
