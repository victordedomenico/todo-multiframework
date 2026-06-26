#!/bin/sh
set -e

echo "Applying database migrations..."
python manage.py migrate --noinput

echo "Starting server..."
exec gunicorn todo_project.wsgi:application --bind 0.0.0.0:8000 --workers 2
