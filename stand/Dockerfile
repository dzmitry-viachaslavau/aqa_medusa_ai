FROM node:24-slim AS source
# Not /app: that name conflicts with the Medusa Admin build.
WORKDIR /server
# Medusa 2.25.6, pinned to a commit. Update it in a separate PR.
ADD https://github.com/medusajs/dtc-starter.git#bfcc962e273c78b9c1999b9d6a27a22548575535 .
RUN corepack enable


FROM source AS backend
RUN pnpm install --frozen-lockfile --filter @dtc/backend

COPY medusa-config.ts apps/backend/medusa-config.ts
RUN pnpm --filter @dtc/backend build

# Set after the install: the build needs devDependencies.
ENV NODE_ENV=production

# Node finds packages in apps/backend/node_modules, so no second install is needed.
WORKDIR /server/apps/backend/.medusa/server
ENV PATH=/server/apps/backend/node_modules/.bin:$PATH

COPY init.sh /usr/local/bin/init.sh

EXPOSE 9000
CMD ["medusa", "start"]


# The store is built on the first start, not here: the build needs a running
# backend and the publishable key, and init creates that key.
FROM source AS storefront
RUN pnpm install --frozen-lockfile --filter @dtc/storefront

ENV NODE_ENV=production
WORKDIR /server/apps/storefront
ENV PATH=/server/apps/storefront/node_modules/.bin:$PATH

COPY storefront.sh /usr/local/bin/storefront.sh

EXPOSE 8000
CMD ["sh", "/usr/local/bin/storefront.sh"]
