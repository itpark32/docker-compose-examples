FROM node:20-alpine

WORKDIR /app

# Сначала зависимости
COPY app/package*.json ./
RUN npm ci --omit=dev

# Потом код
COPY app/ ./

ENV NODE_ENV=production
EXPOSE 3000

CMD ["node", "server.js"]
