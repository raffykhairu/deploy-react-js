FROM node:22-bookworm-slim AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY ..
RUN npm run build

FROM debian:bookworm-slim

RUN apt-get update && \
    apt-get install -y --no-install-recommends apache2 && \
    a2enmod rewrite && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

RUN rm -rf /var/www/html/*
COPY --from=build /app/dist /var/www/html
EXPOSE 8080

CMD ["apache2ctl", "-D", "FOREGROUND"]