FROM node:20-alpine AS build-frontend
WORKDIR /frontend
COPY frontend/package*.json ./
COPY frontend/ .
RUN npm ci
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY backend/package*.json ./
RUN npm install
COPY backend/ .
# Copy built frontend files to public directory
COPY --from=build-frontend /frontend/dist ./public
RUN npm run build
EXPOSE 3001
# Run migrations, seed, then start the server
CMD sh -c "npm run migrate && npm run seed && npm start"
