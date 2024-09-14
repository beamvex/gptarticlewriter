FROM mcr.microsoft.com/playwright:v1.47.1-noble

COPY package.json /

RUN npm install

COPY tsconfig.json /

RUN npm install ts-node -g

COPY tmp/Voodoo-3A-Unveiling-the-Secret-World-of-the-Ancient-Religion-That-is-Still-Alive-Today!.txt /

COPY src/* /