# The base image comes from Google's copy of Docker Hub. Docker Hub itself
# sometimes refuses GitHub's build computers with "429 Too Many Requests".
FROM mirror.gcr.io/library/node:22-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
RUN npm ci --omit=dev
COPY *.mjs ./
USER node
CMD ["node", "server.mjs"]
