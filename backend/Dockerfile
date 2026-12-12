# backend/Dockerfile
FROM node:22

# Ustaw katalog roboczy
WORKDIR /app

# Skopiuj pliki aplikacji do kontenera
COPY package.json ./
COPY package-lock.json ./

# Zainstaluj zależności
RUN npm install

# Skopiuj cały projekt do kontenera
COPY . .

# Otwórz port, na którym będzie działać serwer
EXPOSE 5000

# Uruchom serwer
CMD ["npm", "start"]
