FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev
COPY . .
RUN mkdir -p data && chown -R node:node data
ENV PORT=3000
EXPOSE 3000
USER node
CMD ["node", "server.js"]
