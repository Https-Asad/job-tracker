
FROM node:24-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY . .

RUN addgroup -S appgroup && \
    adduser -S appuser -G appgroup && \
    mkdir -p /app/uploads/cvs && \
    chown -R appuser:appgroup /app/uploads

USER appuser


USER 101

EXPOSE 5000

CMD ["node", "server.js"]
