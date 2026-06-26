# Todo List — Symfony

Application de gestion de tâches (CRUD) construite avec **Symfony 7**, **PHP 8.3**, **PostgreSQL 16** et **Nginx**, orchestrée via Docker Compose.

## Lancement rapide

```bash
cd symfony-todo
docker compose up --build -d
```

L'application est accessible sur [http://localhost:8001](http://localhost:8001)

## Fonctionnalités

- Lister toutes les tâches avec barre de progression
- Créer / Modifier / Supprimer une tâche
- Marquer une tâche comme terminée d'un clic

## Stack technique

| Composant | Version |
|-----------|---------|
| PHP       | 8.3     |
| Symfony   | 7.1     |
| Doctrine ORM | 3.x  |
| PostgreSQL | 16     |
| Nginx     | Alpine  |

## Arrêt

```bash
docker compose down -v
```
