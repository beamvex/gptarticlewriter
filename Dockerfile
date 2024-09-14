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

# COPY --from=huge /usr/lib/libcairo.so.2 /usr/lib/
# COPY --from=huge /usr/lib/libpng16.so.16 /usr/lib/
# COPY --from=huge /usr/lib/libpangocairo-1.0.so.0 /usr/lib/
# COPY --from=huge /usr/lib/libpango-1.0.so.0 /usr/lib/
# COPY --from=huge /usr/lib/libgobject-2.0.so.0 /usr/lib/
# COPY --from=huge /usr/lib/libglib-2.0.so.0 /usr/lib/
# COPY --from=huge /usr/lib/libfreetype.so.6 /usr/lib/
# COPY --from=huge /usr/lib/libjpeg.so.8 /usr/lib/
# COPY --from=huge /usr/lib/libgif.so.7 /usr/lib/
# COPY --from=huge /usr/lib/libfontconfig.so.1 /usr/lib/
# COPY --from=huge /usr/lib/libX11.so.6 /usr/lib/
# COPY --from=huge /usr/lib/libXext.so.6 /usr/lib/
# COPY --from=huge /usr/lib/libXrender.so.1 /usr/lib/
# COPY --from=huge /usr/lib/libxcb.so.1 /usr/lib/
# COPY --from=huge /usr/lib/libxcb-render.so.0 /usr/lib/
# COPY --from=huge /usr/lib/libxcb-shm.so.0 /usr/lib/
# COPY --from=huge /usr/lib/libpixman-1.so.0 /usr/lib/
# COPY --from=huge /usr/lib/libpangoft2-1.0.so.0 /usr/lib
# COPY --from=huge /usr/lib/libharfbuzz.so.0 /usr/lib
# COPY --from=huge /usr/lib/libgio-2.0.so.0 /usr/lib
# COPY --from=huge /usr/lib/libfribidi.so.0 /usr/lib
# COPY --from=huge /usr/lib/libffi.so.8 /usr/lib
# COPY --from=huge /usr/lib/libintl.so.8 /usr/lib
# COPY --from=huge /usr/lib/libpcre2-8.so.0 /usr/lib
# COPY --from=huge /usr/lib/libbz2.so.1 /usr/lib
# COPY --from=huge /usr/lib/libbrotlidec.so.1 /usr/lib
# COPY --from=huge /usr/lib/libexpat.so.1 /usr/lib
# COPY --from=huge /usr/lib/libXau.so.6 /usr/lib
# COPY --from=huge /usr/lib/libXdmcp.so.6 /usr/lib
# COPY --from=huge /usr/lib/libgraphite2.so.3 /usr/lib
# COPY --from=huge /usr/lib/libgmodule-2.0.so.0 /usr/lib
# COPY --from=huge /lib/libmount.so.1 /usr/lib
# COPY --from=huge /usr/lib/libbrotlicommon.so.1 /usr/lib
# COPY --from=huge /usr/lib/libbsd.so.0 /usr/lib
# COPY --from=huge /lib/libblkid.so.1 /usr/lib

COPY --from=huge /lib/*.so.* /usr/lib/
COPY --from=huge /usr/lib/*.so.* /usr/lib/
COPY --from=huge /etc/fonts /etc/fonts/
COPY --from=huge /usr/share/fontconfig /usr/share/fontconfig/


COPY tmp/Voodoo-3A-Unveiling-the-Secret-World-of-the-Ancient-Religion-That-is-Still-Alive-Today!.txt /

COPY src/* /