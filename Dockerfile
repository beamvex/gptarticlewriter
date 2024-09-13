FROM node:22-alpine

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

COPY src/* /