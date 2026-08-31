# Ceyhunlar Plastik — SST v3 Monorepo

An SST v3 monorepo application built with AWS Lambda, API Gateway V2, Cognito, and [Neon](https://neon.tech) serverless Postgres (via Prisma). No VPC — Lambdas reach Neon directly over TLS. [Learn more about SST monorepos](https://sst.dev/docs/set-up-a-monorepo).

---

## Project Structure

This template uses [npm Workspaces](https://docs.npmjs.com/cli/v8/using-npm/workspaces) with 3 packages:

| Package | Description |
|---|---|
| `packages/core/` | Shared code: Prisma client, repositories, helpers, validators |
| `packages/functions/` | Lambda handler functions (AdminApi, PublicApi, Cognito triggers, etc.) |
| `packages/scripts/` | One-off scripts that can be run via `sst shell` with `tsx` |

The `infra/` directory splits AWS infrastructure into logical files:

| File | Description |
|---|---|
| `infra/db.ts` | Neon connection-string secrets (`DatabaseUrl`, `DirectDatabaseUrl`), Prisma DevCommand |
| `infra/cognito.ts` | Cognito User Pool, Groups (owner/admin/user), OAuth client |
| `infra/AdminApi.ts` | Admin API Gateway (JWT-protected) |
| `infra/PublicApi.ts` | Public-facing API |
| `infra/ProtectedApi.ts` | Protected API |
| `infra/OwnerApi.ts` | Owner-level API |

---

## Prerequisites

- Node.js v24.19.0 (see `.nvmrc` — run `nvm use`)
- AWS CLI configured with a named profile (e.g. `eac-prod`)
- A [Neon](https://neon.tech) account with a project/branch per stage
- `psql` / `pg_dump` / `pg_restore` (only for the one-time prod data migration)

---

## Environment Variables

Set the following in the **root `.env`** file:

```bash
AWS_REGION="eu-west-1"
HOSTED_ZONE_ID="your-route53-hosted-zone-id"
DOMAIN="yourdomain.com"
```

Database connection strings are **not** env vars — they are SST secrets, set per stage:

```bash
# DatabaseUrl       → Neon POOLED (PgBouncer) URL — used by Lambda at runtime
# DirectDatabaseUrl → Neon DIRECT (unpooled) URL — used by the Prisma CLI

npx sst secret set DatabaseUrl       "postgresql://…-pooler.…/neondb?sslmode=require" --stage prod
npx sst secret set DirectDatabaseUrl "postgresql://….…/neondb?sslmode=require"        --stage prod

npx sst secret set DatabaseUrl       "<dev pooled>" --stage dev
npx sst secret set DirectDatabaseUrl "<dev direct>" --stage dev

# Fallback applied to every stage without an explicit value (personal `sst dev` stages)
npx sst secret set DatabaseUrl       "<dev pooled>" --fallback
npx sst secret set DirectDatabaseUrl "<dev direct>" --fallback
```

> `packages/core/.env` is only read by the Prisma CLI when run **outside** `sst shell`. Inside `sst shell --target Prisma`, SST injects `DATABASE_URL` from the stage's `DirectDatabaseUrl` secret.

---

## Local Development

### 1. Install dependencies

```bash
npm install
```

### 2. Point your stage at Neon

Personal stages use Neon too. Either set the shared fallback once (see **Environment Variables**),
or give your stage its own Neon branch:

```bash
npx sst secret set DatabaseUrl       "<your branch pooled url>" --stage <your-stage>
npx sst secret set DirectDatabaseUrl "<your branch direct url>" --stage <your-stage>
```

### 3. Start the dev server

```bash
export AWS_PROFILE=eac-prod
npx sst dev --stage kubi
```

> Replace `kubi` with your own personal stage name. Each developer uses their own stage to avoid conflicts.

### 4. Run migrations

```bash
npx sst shell --stage kubi --target Prisma -- bash -lc "cd packages/core && npx prisma migrate dev --name <migration-name>"
npx sst shell --stage kubi --target Prisma -- bash -lc "cd packages/core && npx prisma generate"
```

> No `sst tunnel` needed — Neon is reached over the public internet. `--target Prisma`
> injects `DATABASE_URL` = your stage's `DirectDatabaseUrl` secret.

### 5. (Optional) Open Prisma Studio

While `sst dev` is running, in a new terminal:

```bash
npx sst shell --stage kubi --target Prisma -- bash -lc "cd packages/core && npx prisma studio"
```

---

## Deploying to AWS

### 1. Set your AWS profile

```bash
export AWS_PROFILE=eac-prod
```

### 2. Deploy a stage

```bash
npx sst deploy --stage test-1
```

> Use any stage name (e.g. `test-1`, `staging`). The stage `prod` has `protect: true` and `removal: "retain"` — it cannot be removed accidentally.

---

## Database Migrations on a Deployed Stage

Neon is public — no tunnel. `--target Prisma` injects `DATABASE_URL` = the stage's `DirectDatabaseUrl` secret.

### Run migrations

```bash
npx sst shell --stage dev --target Prisma -- bash -lc "cd packages/core && npx prisma migrate deploy"
```

> Use `migrate deploy` (not `migrate dev`) for deployed stages. It applies existing migration files without resetting or creating new ones.

### (Optional) Prisma Studio against the deployed DB

```bash
npx sst shell --stage dev --target Prisma -- bash -lc "cd packages/core && npx prisma studio"
```

---

## Migrating prod data from RDS to Neon (one-time)

Run this **before** deploying the Neon changes to `prod`, while the RDS instance still exists.

```bash
# 1. Create a Neon project + `prod` branch; copy its pooled + direct URLs.

# 2. Dump the current prod RDS (needs the tunnel — check out the pre-Neon commit first):
sudo npx sst tunnel install            # once
npx sst tunnel --stage prod            # keep running
#   in another terminal:
RDS_URL=$(npx sst shell --stage prod --target Prisma -- bash -lc 'echo "$DATABASE_URL"')
pg_dump "$RDS_URL" --no-owner --no-privileges -Fc -f prod.dump

# 3. Restore into Neon (DIRECT url):
pg_restore --no-owner --no-privileges --clean --if-exists -d "<NEON_PROD_DIRECT_URL>" prod.dump
#   The _prisma_migrations table is copied too, so `migrate deploy` becomes a no-op.

# 4. Set the secrets (see Environment Variables), then deploy:
#      - a throwaway stage first to smoke-test,
#      - then `dev`, then `prod`.
```

**prod cutover caveats:**

- `protect: true` on `prod` can block a deploy that removes protected resources — temporarily
  disable `protect` in `sst.config.ts` for the cutover deploy, then re-enable it.
- App-level `removal: "retain"` means the prod RDS instance + VPC + NAT/bastion are **left
  orphaned** in AWS after the deploy. Delete them by hand from the console to stop billing
  (RDS instance, NAT gateway/EC2, Elastic IP, VPC, bastion).
- `dev` uses `removal: "remove"`, so its RDS + VPC are torn down automatically on deploy.

---

## Tearing Down a Stage

```bash
npx sst remove --stage test-1
```

> `prod` is protected — `sst remove --stage prod` will fail by design.

---

## Authentication — Cognito

Authentication is managed via **AWS Cognito** (`infra/cognito.ts`).

### User Pool

- Sign-in method: **email**
- Email verification is sent on registration
- Three user groups with role precedence:

| Group | Precedence | Description |
|---|---|---|
| `owner` | 1 | Full access |
| `admin` | 2 | Admin panel access |
| `user` | 3 | Regular users |

### OAuth Client

- OAuth flow: `code`
- Token validity: Access/ID = 60 min, Refresh = 30 days
- Scopes: `phone`, `email`, `openid`, `profile`
- Callback URL: `{baseUrl}/api/auth/callback/cognito`

### Domains

| Stage | Cognito domain |
|---|---|
| `prod` | `auth.yourdomain.com` |
| `dev` | `auth-dev.yourdomain.com` |
| other | no custom domain |

### Post-Confirmation Trigger

When a user confirms their email (`PostConfirmation_ConfirmSignUp`), a Lambda trigger (`postConfirmation.ts`) automatically creates a `User` record in the database:

```
Cognito confirm email
  → postConfirmation Lambda
    → Check if User exists (by cognitoSub)
      → If not: create User in DB with email, identifier, groups: ["user"]
```

The trigger is linked to the `DatabaseUrl` secret and connects to Neon directly.

---

## Admin API

The Admin API (`infra/AdminApi.ts`) is an AWS API Gateway V2 protected by a **Cognito JWT Authorizer**. All routes require a valid Bearer token in the `Authorization` header.

### Domain

| Stage | Domain |
|---|---|
| `prod` | `admin.api.yourdomain.com` |
| `dev` | `admin.dev.api.yourdomain.com` |
| other | auto-assigned API Gateway URL |

### Throttling

- Rate limit: 100 req/s
- Burst limit: 200 req/s

### API Routes

#### Users
| Method | Path | Description |
|---|---|---|
| GET | `/users` | List all users |

#### Categories
| Method | Path | Description |
|---|---|---|
| POST | `/categories` | Create category |
| GET | `/categories` | List categories |
| GET | `/categories/{id}` | Get category |
| PUT | `/categories/{id}` | Update category |
| DELETE | `/categories/{id}` | Delete category |

#### Colors
| Method | Path | Description |
|---|---|---|
| POST | `/colors` | Create color |
| GET | `/colors` | List colors |
| GET | `/colors/{id}` | Get color |
| PUT | `/colors/{id}` | Update color |
| DELETE | `/colors/{id}` | Delete color |

#### Suppliers
| Method | Path | Description |
|---|---|---|
| POST | `/suppliers` | Create supplier |
| GET | `/suppliers` | List suppliers |
| GET | `/suppliers/{id}` | Get supplier |
| PUT | `/suppliers/{id}` | Update supplier |
| DELETE | `/suppliers/{id}` | Delete supplier |

#### Products
| Method | Path | Description |
|---|---|---|
| POST | `/products` | Create product |
| GET | `/products` | List products |
| GET | `/products/{id}` | Get product |
| PUT | `/products/{id}` | Update product |
| DELETE | `/products/{id}` | Delete product |

#### Product Variants
| Method | Path | Description |
|---|---|---|
| POST | `/product-variants` | Create variant |
| GET | `/product-variants` | List variants |
| GET | `/product-variants/{id}` | Get variant |
| PUT | `/product-variants/{id}` | Update variant |
| DELETE | `/product-variants/{id}` | Delete variant |

#### Product Variant Suppliers
| Method | Path | Description |
|---|---|---|
| POST | `/product-variant-suppliers` | Link supplier to variant |
| GET | `/product-variant-suppliers` | List variant-supplier links |
| GET | `/product-variant-suppliers/{id}` | Get link |
| PUT | `/product-variant-suppliers/{id}` | Update link |
| DELETE | `/product-variant-suppliers/{id}` | Remove link |

#### Measurement Types
| Method | Path | Description |
|---|---|---|
| POST | `/measurement-types` | Create measurement type |
| GET | `/measurement-types` | List measurement types |
| GET | `/measurement-types/{id}` | Get measurement type |
| PUT | `/measurement-types/{id}` | Update measurement type |

> Available measurement codes: `D` (Diameter), `L` (Length), `T` (Thickness), `A` (Angle), `W` (Width), `H` (Height)

#### Product Measurements
| Method | Path | Description |
|---|---|---|
| POST | `/product-measurements` | Add measurement to variant |
| GET | `/product-measurements` | List measurements |
| GET | `/product-measurements/{id}` | Get measurement |
| PUT | `/product-measurements/{id}` | Update measurement |
| DELETE | `/product-measurements/{id}` | Delete measurement |

#### Materials
| Method | Path | Description |
|---|---|---|
| POST | `/materials` | Create material |
| GET | `/materials` | List materials |
| GET | `/materials/{id}` | Get material |
| PUT | `/materials/{id}` | Update material |
| DELETE | `/materials/{id}` | Delete material |

#### Assets
| Method | Path | Description |
|---|---|---|
| POST | `/assets` | Create asset (IMAGE, VIDEO, PDF, TECHNICAL_DRAWING, CERTIFICATE) |
| GET | `/assets` | List assets |
| GET | `/assets/{id}` | Get asset |
| PUT | `/assets/{id}` | Update asset |
| DELETE | `/assets/{id}` | Delete asset |

---

## Product Variant Full Code

Variant codes follow the format: **`{ProductCode}.{SupplierCode}.{VersionCode}.{VariantIndex}`**

| Segment | Example | Description |
|---|---|---|
| `ProductCode` | `1.9` | Category.Product number |
| `SupplierCode` | `A` | Catalog supplier code (assigned per variant) |
| `VersionCode` | `V1` | Version of the variant |
| `VariantIndex` | `1` | Auto-incremented index per product+version group |

**Example:** `1.9.A.V1.1`, `1.9.A.V1.2`, `1.24.A.V1.59`

> Note: Multiple suppliers can be linked to the same variant (the `SupplierCode` is a catalog-level code, not tied to a single supplier record). The `VariantIndex` is automatically assigned on creation.

---

## Prisma

- Schema: `packages/core/prisma/schema.prisma`
- Migrations: `packages/core/prisma/migrations/`
- Config: `packages/core/prisma.config.ts`
- Generated client: `packages/core/prisma/generated/prisma/`

After any schema change, run against your stage:

```bash
npx sst shell --stage <stage> --target Prisma -- bash -lc "cd packages/core && npx prisma migrate dev --name describe-your-change"
npx sst shell --stage <stage> --target Prisma -- bash -lc "cd packages/core && npx prisma generate"
```

For a deployed stage, use `migrate deploy` via `sst shell --target Prisma` as described above.

---

**SST Community** — [Discord](https://sst.dev/discord) | [YouTube](https://www.youtube.com/c/sst-dev) | [X.com](https://x.com/SST_dev)
