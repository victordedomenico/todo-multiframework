# Todo List — Django

Application de gestion de tâches (CRUD) construite avec **Django 5**, **Python 3.12**, **PostgreSQL 16** et **Gunicorn**, orchestrée via Docker Compose.

## Lancement rapide

```bash
cd django-todo
docker compose up --build -d
```

L'application est accessible sur [http://localhost:8002](http://localhost:8002)

## Fonctionnalités

- Lister toutes les tâches avec barre de progression
- Créer / Modifier / Supprimer une tâche
- Marquer une tâche comme terminée d'un clic

## Stack technique

| Composant  | Version |
|------------|---------|
| Python     | 3.12    |
| Django     | 5.0     |
| PostgreSQL | 16      |
| Gunicorn   | 22.0    |

## Arrêt

```bash
docker compose down -v
```
