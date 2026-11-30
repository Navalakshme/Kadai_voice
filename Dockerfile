FROM node:20-alpine
WORKDIR /app
COPY package.json server.mjs ./
COPY dist ./dist
EXPOSE 4173
ENV HOST=0.0.0.0 PORT=4173
CMD ["node", "server.mjs"]
