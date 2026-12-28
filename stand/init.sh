#!/bin/sh
# Prepares the database. Safe to run again on an existing one.
set -eu

# An empty password would leave a user who can never log in.
: "${ADMIN_EMAIL:?is empty}" "${ADMIN_PASSWORD:?is empty}"

# Also seeds regions, products and the publishable key.
medusa db:migrate

# "medusa user" fails if the user exists, which is fine on a repeated run.
if output=$(medusa user -e "$ADMIN_EMAIL" -p "$ADMIN_PASSWORD" 2>&1); then
  echo "Admin created: $ADMIN_EMAIL"
elif echo "$output" | grep -q "User with email: .* already exists"; then
  echo "Admin already exists: $ADMIN_EMAIL"
else
  echo "$output" >&2
  exit 1
fi
