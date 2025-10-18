# Multi-stage Dockerfile for a Next.js app
FROM node:18-alpine AS builder

WORKDIR /app
ENV NODE_ENV=production

# Install dependencies first for caching
COPY package.json package-lock.json* yarn.lock* ./
RUN apk add --no-cache bash git openssh
RUN npm ci --legacy-peer-deps

COPY . .

RUN npm run build

FROM node:18-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000

COPY --from=builder /app/package.json /app/package.json
COPY --from=builder /app/node_modules /app/node_modules
COPY --from=builder /app/.next /app/.next
COPY --from=builder /app/public /app/public

EXPOSE 3000
CMD ["npm", "start"]
