FROM php:8.0-apache

# Installer les dépendances nécessaires pour Symfony
RUN apt-get update \
    && apt-get install -y \
    libpq-dev \
    zip \
    unzip \
    git \
    && docker-php-ext-install pdo pdo_pgsql

# Activer les modules Apache nécessaires pour Symfony
RUN a2enmod rewrite

# Définir le répertoire de travail
WORKDIR /var/www/html

# Copier le code source Symfony dans le conteneur
COPY app/ .

# Exposer le port 80 d'Apache
EXPOSE 80

# Commande par défaut pour démarrer Apache
CMD ["apache2-foreground"]
