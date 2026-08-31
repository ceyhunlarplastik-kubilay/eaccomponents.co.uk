/**
 * Database connection is now Neon (serverless Postgres, reached over the public
 * internet with TLS). No VPC / RDS / NAT / bastion anymore.
 *
 * Connection strings are provided per stage via SST secrets:
 *   - DatabaseUrl        → Neon POOLED (PgBouncer) URL, used by Lambda runtime
 *   - DirectDatabaseUrl  → Neon DIRECT (unpooled) URL, used by Prisma CLI
 *
 * Set them with:
 *   npx sst secret set DatabaseUrl       "<pooled url>"  --stage <stage>
 *   npx sst secret set DirectDatabaseUrl "<direct url>"  --stage <stage>
 *   npx sst secret set DatabaseUrl       "<pooled url>"  --fallback   # personal stages
 *   npx sst secret set DirectDatabaseUrl "<direct url>"  --fallback
 */

export const databaseUrl = new sst.Secret("DatabaseUrl");
export const directDatabaseUrl = new sst.Secret("DirectDatabaseUrl");

new sst.x.DevCommand("Prisma", {
  link: [directDatabaseUrl],
  environment: {
    // Prisma CLI (migrate / studio / db) uses a DIRECT connection.
    DATABASE_URL: directDatabaseUrl.value,
  },
  dev: {
    autostart: false,
    command: 'bash -lc "cd packages/core && npx prisma studio"',
  },
});
