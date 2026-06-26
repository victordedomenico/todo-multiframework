# Multiproject — Todo List Apps

Cinq applications de gestion de tâches (CRUD) identiques en fonctionnalités, chacune dans un framework différent.

| Application  | Framework       | Langage     | Port | Dossier         |
|--------------|-----------------|-------------|------|-----------------|
| Symfony Todo | Symfony 7       | PHP 8.4     | 8001 | `symfony-todo/` |
| Django Todo  | Django 5        | Python 3.12 | 8002 | `django-todo/`  |
| Java Todo    | Spring Boot 3   | Java 21     | 8003 | `java-todo/`    |
| .NET Todo    | ASP.NET Core 9  | C#          | 8004 | `dotnet-todo/`  |
| Angular Todo | Angular 18 + Express | TypeScript / JS | 8005 | `angular-todo/` |

## Lancement

Chaque application se lance indépendamment :

```bash
# Symfony
cd symfony-todo && docker compose up --build -d

# Django
cd django-todo && docker compose up --build -d

# Java
cd java-todo && docker compose up --build -d

# .NET
cd dotnet-todo && docker compose up --build -d

# Angular
cd angular-todo && docker compose up --build -d
```

## Accès

- Symfony : [http://localhost:8001](http://localhost:8001)
- Django  : [http://localhost:8002](http://localhost:8002)
- Java    : [http://localhost:8003](http://localhost:8003)
- .NET    : [http://localhost:8004](http://localhost:8004)
- Angular : [http://localhost:8005](http://localhost:8005)

## Arrêt

```bash
docker compose down -v
```

(à lancer dans chaque dossier d'application)
