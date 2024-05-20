FROM php:8.1-apache

# Install necessary dependencies for Symfony
RUN apt-get update \
    && apt-get install -y \
    libpq-dev \
    npm \
    zip \
    unzip \
    git \
    && docker-php-ext-install pdo pdo_mysql pdo_pgsql
# Install Composer
RUN curl -sS https://getcomposer.org/installer | php -- --install-dir=/usr/local/bin --filename=composer

# Install Symfony CLI
RUN curl -sS https://get.symfony.com/cli/installer | bash -s -- --install-dir=/usr/local/bin

# Enable necessary Apache modules for Symfony
RUN a2enmod rewrite

# Set the working directory
WORKDIR /var/www/html

# Copy the Symfony source code into the container
COPY app/ .
COPY app/vhost.conf /etc/apache2/sites-available/000-default.conf

# Install PHP dependencies with Composer
RUN composer install

#RUN php bin/console assets:install --symlink


RUN npm install
RUN npm run build

# Expose Apache's port 80
EXPOSE 80

# Default command to start Apache
CMD ["apache2-foreground"]