#!/bin/sh
# Creates stand/.env from .env.example with random secrets. Never overwrites it.
set -eu
cd "$(dirname "$0")"

if [ -e .env ]; then
  echo "stand/.env already exists, nothing to do"
  exit 0
fi

umask 077
while IFS= read -r line; do
  case "$line" in
    *=change-me) echo "${line%%=*}=$(openssl rand -hex 16)" ;;
    *) echo "$line" ;;
  esac
done < .env.example > .env
echo "Created stand/.env"
