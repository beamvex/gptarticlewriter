FROM mcr.microsoft.com/playwright:v1.47.1-noble

COPY package.json /

RUN npm install

COPY tsconfig.json /

RUN npm install ts-node -g

COPY src/* /