import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const migrationsDirectory = path.resolve(process.cwd(), "supabase/migrations");

function migrationSql(filename: string): string {
  return fs.readFileSync(path.join(migrationsDirectory, filename), "utf8");
}

describe("database migration security structure", () => {
  it("contains unique application and contact idempotency constraints", () => {
    const setup = migrationSql("202612100001_phase2_database_setup.sql");
    const completion = migrationSql("202612100002_phase2_database_completion.sql");

    expect(setup).toContain("applications_application_ref_unique unique (application_ref)");
    expect(setup).toContain("applications_idempotency_key_unique unique (idempotency_key)");
    expect(completion).toContain("contact_enquiries_idempotency_key_unique");
    expect(completion).toContain("unique (idempotency_key)");
  });

  it("enables and forces RLS and revokes public table privileges", () => {
    const setup = migrationSql("202612100001_phase2_database_setup.sql");

    expect(setup).toContain("applications enable row level security");
    expect(setup).toContain("applications force row level security");
    expect(setup).toContain("contact_enquiries enable row level security");
    expect(setup).toContain("contact_enquiries force row level security");
    expect(setup).toContain("revoke all on table public.applications from anon, authenticated");
    expect(setup).toContain("revoke all on table public.contact_enquiries from anon, authenticated");
  });

  it("grants privileged table access only through service_role", () => {
    const setup = migrationSql("202612100001_phase2_database_setup.sql");

    expect(setup).toContain("grant all on table public.applications to service_role");
    expect(setup).toContain("grant all on table public.contact_enquiries to service_role");
  });

  it("contains no destructive migration statements", () => {
    const sql = [
      migrationSql("202612100001_phase2_database_setup.sql"),
      migrationSql("202612100002_phase2_database_completion.sql"),
    ].join("\n").toLowerCase();

    expect(sql).not.toMatch(/drop\s+table|truncate\s+table|drop\s+schema|delete\s+from/);
  });
});
