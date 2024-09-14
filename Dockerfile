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

COPY tsconfig.json /

RUN npm install ts-node -g

COPY tmp/Voodoo-3A-Unveiling-the-Secret-World-of-the-Ancient-Religion-That-is-Still-Alive-Today!.txt /

COPY src/* /