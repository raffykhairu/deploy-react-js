# --- STAGE 1: Build Aplikasi React ---
FROM node:22-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build


# --- STAGE 2: Production Server (Official Apache httpd) ---
FROM httpd:2.4-bookworm

# Aktifkan mod_rewrite dan izinkan .htaccess (AllowOverride All) di httpd.conf
RUN sed -i '/LoadModule rewrite_module/s/^#//g' /usr/local/apache2/conf/httpd.conf && \
    sed -i 's/AllowOverride None/AllowOverride All/g' /usr/local/apache2/conf/httpd.conf

# Salin hasil build React ke htdocs milik httpd
# (Ubah '/app/dist' menjadi '/app/build' jika menggunakan Create React App)
COPY --from=builder /app/dist/ /usr/local/apache2/htdocs/

EXPOSE 80