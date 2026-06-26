#!/bin/sh
set -e

echo "Waiting for database..."
until php -r "new PDO('pgsql:host=db;dbname=todo_db', 'todo_user', 'todo_pass');" 2>/dev/null; do
  sleep 1
done

echo "Running migrations..."
php bin/console doctrine:migrations:migrate --no-interaction

echo "Clearing cache..."
php bin/console cache:clear

exec "$@"
