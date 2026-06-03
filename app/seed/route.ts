import postgres from "postgres";

import { users, apartments, payments } from "@/app/lib/placeholder-data";

function getConnectionString() {
  return process.env.POSTGRES_URL ?? process.env.SUPABASE_DB_URL;
}

export async function GET() {
  const connectionString = getConnectionString();

  if (!connectionString) {
    return Response.json(
      {
        error:
          "Missing database URL. Set POSTGRES_URL or SUPABASE_DB_URL in your .env.local file.",
      },
      { status: 500 },
    );
  }

  const sql = postgres(connectionString, { ssl: "require" });

  try {
    // Set statement timeout to 30 seconds to avoid hanging
    await sql`SET statement_timeout = '30s'`;

    // Wrap all seed operations in a transaction
    const result = await sql.begin(async (sql) => {
      // Drop tables in reverse dependency order so FK constraints don't block
      await sql`DROP TABLE IF EXISTS payments CASCADE`;
      await sql`DROP TABLE IF EXISTS apartments CASCADE`;
      await sql`DROP TABLE IF EXISTS users CASCADE`;

      // --- Users ---
      await sql`
        CREATE TABLE users (
          id             SERIAL PRIMARY KEY,
          username       VARCHAR(255) NOT NULL UNIQUE,
          email          VARCHAR(255) NOT NULL UNIQUE,
          provider       VARCHAR(255),
          confirmed      BOOLEAN      NOT NULL DEFAULT false,
          blocked        BOOLEAN      NOT NULL DEFAULT false,
          created_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW()
        )
      `;

      const insertedUsers = await Promise.all(
        users.map((u) =>
          sql<{ id: number }[]>`
            INSERT INTO users (username, email, provider, confirmed, blocked)
            VALUES (${u.username}, ${u.email}, ${u.provider}, ${u.confirmed}, ${u.blocked})
            RETURNING id
          `,
        ),
      );
      const userIds = insertedUsers.map((r) => r[0].id);

      // --- Apartments ---
      await sql`
        CREATE TABLE apartments (
          id              SERIAL PRIMARY KEY,
          idapto          INT          NOT NULL,
          name            VARCHAR(255) NOT NULL,
          apartmentvalue  NUMERIC,
          link            TEXT         NOT NULL,
          deliver_date    DATE,
          created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
        )
      `;

      const insertedApts = await Promise.all(
        apartments.map((a) =>
          sql<{ id: number }[]>`
            INSERT INTO apartments (idapto, name, apartmentvalue, link, deliver_date)
            VALUES (${a.idapto}, ${a.name}, ${a.apartmentvalue}, ${a.link}, ${a.deliver_date})
            RETURNING id
          `,
        ),
      );
      const apartmentIds = insertedApts.map((r) => r[0].id);

      // --- Payments ---
      await sql`
        CREATE TABLE payments (
          id                  SERIAL       PRIMARY KEY,
          idpay               UUID         NOT NULL DEFAULT gen_random_uuid(),
          downpaymentamount   NUMERIC,
          payment_date        DATE,
          whomustpay          VARCHAR(255),
          referenceapto       VARCHAR(255),
          paid                BOOLEAN      NOT NULL DEFAULT false,
          apartment_id        INT          REFERENCES apartments(id) ON DELETE SET NULL,
          user_id             INT          REFERENCES users(id)      ON DELETE SET NULL,
          created_at          TIMESTAMPTZ  NOT NULL DEFAULT NOW()
        )
      `;

      await Promise.all(
        payments.map((p) =>
          sql`
            INSERT INTO payments
              (downpaymentamount, payment_date, whomustpay, referenceapto, paid, apartment_id, user_id)
            VALUES
              (${p.downpaymentamount}, ${p.payment_date}, ${p.whomustpay},
               ${p.referenceapto}, ${p.paid},
               ${apartmentIds[p.apartment_index]}, ${userIds[p.user_index]})
          `,
        ),
      );

      const counts = await sql<{ users: number; apartments: number; payments: number }[]>`
        SELECT
          (SELECT COUNT(*)::int FROM users)      AS users,
          (SELECT COUNT(*)::int FROM apartments) AS apartments,
          (SELECT COUNT(*)::int FROM payments)   AS payments
      `;

      return counts[0];
    });

    return Response.json({
      message: "Database seeded successfully.",
      rows: result,
    });
  } catch (error) {
    console.error("Seed error", error);

    return Response.json(
      { error: "Failed to seed database." },
      { status: 500 },
    );
  } finally {
    await sql.end({ timeout: 5 });
  }
}
