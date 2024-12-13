# frontend/Dockerfile
FROM node:16

# Ustaw katalog roboczy
WORKDIR /app

# Skopiuj pliki aplikacji do kontenera
COPY package.json ./
COPY package-lock.json ./

# Zainstaluj zależności
RUN npm install

# Skopiuj cały projekt do kontenera
COPY . .

# Zbuduj aplikację React
RUN npm run build

# Otwórz port, na którym będzie działać frontend
EXPOSE 3000

# Uruchom serwer produkcyjny
CMD ["npm", "start"]
