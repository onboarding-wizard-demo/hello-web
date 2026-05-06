FROM node:20-alpine

WORKDIR /app
COPY package.json ./
RUN npm install --omit=dev

COPY src ./src

ENV HELLO_API_URL=http://hello-api:8000
EXPOSE 3000
CMD ["node", "src/index.js"]
