FROM node:22-alpine as huge

RUN apk add --update --no-cache \
    make \
    g++ \
    jpeg-dev \
    cairo-dev \
    giflib-dev \
    pango-dev \
    libtool \
    autoconf \
    automake

COPY package.json /

RUN npm install

RUN npm install ts-node -g

COPY tsconfig.json /

FROM node:22-alpine

COPY package.json /

COPY tsconfig.json /
COPY --from=huge /node_modules /node_modules/

COPY src/* /