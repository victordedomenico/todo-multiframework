# Todo List — Java (Spring Boot)

Application de gestion de tâches (CRUD) construite avec **Spring Boot 3**, **Java 21**, **PostgreSQL 16** et **Thymeleaf**, orchestrée via Docker Compose.

## Lancement rapide

```bash
cd java-todo
docker compose up --build -d
```

L'application est accessible sur [http://localhost:8003](http://localhost:8003)

> Le premier build Maven peut prendre quelques minutes (téléchargement des dépendances).

## Fonctionnalités

- Lister toutes les tâches avec barre de progression
- Créer / Modifier / Supprimer une tâche
- Marquer une tâche comme terminée d'un clic

## Stack technique

| Composant    | Version |
|--------------|---------|
| Java         | 21      |
| Spring Boot  | 3.3     |
| Spring Data JPA | -    |
| Thymeleaf    | -       |
| PostgreSQL   | 16      |

## Arrêt

```bash
docker compose down -v
```
