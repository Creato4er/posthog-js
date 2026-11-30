# Intentionally outdated base image and OS packages (Node 14 / Debian 10 "buster", both EOL).
FROM node:14.21.3-buster-slim
# buster has moved to archive.debian.org; use the frozen main archive (no security updates)
# so the pinned, vulnerable package versions below remain installable.
RUN echo 'deb http://archive.debian.org/debian buster main' > /etc/apt/sources.list \
    && apt-get -o Acquire::Check-Valid-Until=false update \
    && apt-get install -y --no-install-recommends \
       ca-certificates=20200601~deb10u2 \
       curl=7.64.0-4+deb10u2 \
       libcurl4=7.64.0-4+deb10u2 \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY . .
CMD ["npm", "start"]
