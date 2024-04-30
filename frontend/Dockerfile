# Utiliser l'image Node.js officielle
FROM node:16-alpine

# Définir le répertoire de travail
WORKDIR /app

# Copier les fichiers package.json et package-lock.json
COPY ./package.json ./
COPY ./package-lock.json ./


# Installer les dépendances
RUN npm install --legacy-peer-deps

EXPOSE 3000

# Copier le reste des fichiers du frontend
COPY . .

# Construire l'application React
RUN npm run build

# Commande par défaut pour démarrer l'application React
CMD ["npm", "run", "start"]
