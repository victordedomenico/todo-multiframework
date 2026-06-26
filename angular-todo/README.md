# Todo List — Angular

Application de gestion de tâches (CRUD) construite avec **Angular 18**, un backend **Node.js / Express** et **PostgreSQL 16**, orchestrée via Docker Compose.

## Architecture

```
browser → Nginx (port 8005)
              ├── / → Angular SPA (dist statique)
              └── /api/ → proxy → Express API (port 3000) → PostgreSQL
```

## Lancement rapide

```bash
cd angular-todo
docker compose up --build -d
```

L'application est accessible sur [http://localhost:8005](http://localhost:8005)

> Le premier build installe les dépendances npm d'Angular (~500 MB), comptez 3-5 minutes.

## Fonctionnalités

- Lister toutes les tâches avec barre de progression
- Créer / Modifier / Supprimer une tâche
- Marquer une tâche comme terminée d'un clic

## Stack technique

| Composant    | Version |
|--------------|---------|
| Angular      | 18      |
| Node.js      | 20      |
| Express      | 4.x     |
| PostgreSQL   | 16      |
| Nginx        | Alpine  |

## Arrêt

```bash
docker compose down -v
```
