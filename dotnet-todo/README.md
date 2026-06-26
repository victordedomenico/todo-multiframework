# Todo List — .NET

Application de gestion de tâches (CRUD) construite avec **ASP.NET Core 9 MVC**, **Entity Framework Core**, **PostgreSQL 16** et des vues Razor, orchestrée via Docker Compose.

## Lancement rapide

```bash
cd dotnet-todo
docker compose up --build -d
```

L'application est accessible sur [http://localhost:8004](http://localhost:8004)

## Fonctionnalités

- Lister toutes les tâches avec barre de progression
- Créer / Modifier / Supprimer une tâche
- Marquer une tâche comme terminée d'un clic

## Stack technique

| Composant         | Version |
|-------------------|---------|
| .NET              | 9.0     |
| ASP.NET Core MVC  | 9.0     |
| Entity Framework Core | 9.0 |
| PostgreSQL        | 16      |

## Arrêt

```bash
docker compose down -v
```
