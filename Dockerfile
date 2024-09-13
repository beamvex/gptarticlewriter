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

COPY tsconfig.json /

RUN find / > files.txt

FROM node:22-alpine

COPY package.json /

COPY tsconfig.json /
COPY --from=huge /node_modules /node_modules/
COPY --from=huge /files.txt /

RUN npm install ts-node -g

COPY --from=huge /usr/lib/libcairo.so.2 /usr/lib/
COPY --from=huge /usr/lib/libpng16.so.16 /usr/lib/
COPY --from=huge /usr/lib/libpangocairo-1.0.so.0 /usr/lib/
COPY --from=huge /usr/lib/libpango-1.0.so.0 /usr/lib/
COPY --from=huge /usr/lib/libgobject-2.0.so.0 /usr/lib/
COPY --from=huge /usr/lib/libglib-2.0.so.0 /usr/lib/
COPY --from=huge /usr/lib/libfreetype.so.6 /usr/lib/
COPY --from=huge /usr/lib/libjpeg.so.8 /usr/lib/
COPY --from=huge /usr/lib/libgif.so.7 /usr/lib/

COPY tmp/Voodoo-3A-Unveiling-the-Secret-World-of-the-Ancient-Religion-That-is-Still-Alive-Today!.txt /

COPY src/* /