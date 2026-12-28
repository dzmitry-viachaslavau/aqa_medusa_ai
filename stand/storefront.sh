#!/bin/sh
# Builds the storefront on the first start of a container, then serves it.
set -eu

NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY=$(node -e '
  const { Client } = require("pg");
  (async () => {
    const db = new Client({ connectionString: process.env.DATABASE_URL });
    await db.connect();
    const { rows } = await db.query(
      "select token from api_key where type = $1 and revoked_at is null order by created_at limit 1",
      ["publishable"],
    );
    await db.end();
    if (!rows.length) throw new Error("No publishable key in the database");
    process.stdout.write(rows[0].token);
  })().catch((error) => { console.error(error.message); process.exit(1); });
')
export NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY

# The key is baked into the build, so a new key needs a new build.
if [ "$(cat .built-with-key 2>/dev/null)" != "$NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY" ]; then
  next build
  echo "$NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY" > .built-with-key
fi

exec next start -p 8000
