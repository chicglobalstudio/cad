## Debian is the way
FROM node:22-bookworm

## Set workdir
WORKDIR /backend

## Install all the latest updates & dependencies
## We need to bust the cache for this, or we'll get stale images
ARG CACHEBUST=1
COPY package* ./
RUN apt-get update && apt-get install -y vim
RUN npm install pm2 && npm ci

## We run the app from source, makes debugging easier
COPY package.json package.json
COPY src src
COPY local-config.mjs local-config.mjs

## Add a user to run the app
RUN useradd --home-dir /backend --comment FreeSewing --no-create-home --uid 2000 freesewing
RUN chown -R freesewing /backend

## Drop privleges and run app
USER freesewing
CMD ["./node_modules/.bin/pm2-runtime", "start", "./src/index.mjs"]
