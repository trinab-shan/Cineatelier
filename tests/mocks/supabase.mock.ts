import { vi } from "vitest";

export type SupabaseQueryMock = {
  insert: ReturnType<typeof vi.fn>;
  select: ReturnType<typeof vi.fn>;
  update: ReturnType<typeof vi.fn>;
  delete: ReturnType<typeof vi.fn>;
  eq: ReturnType<typeof vi.fn>;
  gte: ReturnType<typeof vi.fn>;
  limit: ReturnType<typeof vi.fn>;
  maybeSingle: ReturnType<typeof vi.fn>;
};

export function createSupabaseMock() {
  const query = {} as SupabaseQueryMock;
  query.insert = vi.fn(() => query);
  query.select = vi.fn(() => query);
  query.update = vi.fn(() => query);
  query.delete = vi.fn(() => query);
  query.eq = vi.fn(() => query);
  query.gte = vi.fn(() => query);
  query.limit = vi.fn(() => Promise.resolve({ data: [], error: null }));
  query.maybeSingle = vi.fn(() => Promise.resolve({ data: null, error: null }));

  const from = vi.fn(() => query);
  return {
    client: { from },
    from,
    query,
  };
}
