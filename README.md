# Atelier OAuth 2.0 et OpenID Connect avec Keycloak

Sécurisation d'une application React + Spring Boot avec Keycloak : authentification par OpenID Connect (Authorization Code + PKCE) et autorisation selon les rôles `USER` et `ADMIN`.

- **Auteur :** Taoufik KEHAL
- **Formation :** Master SDIA, ENSET Mohammedia
- **Module :** Sécurité des systèmes distribués

## Étude de cas

Une application de gestion des demandes avec deux types d'utilisateurs :

| Rôle | Droits |
|---|---|
| `USER` | Créer une demande et consulter ses demandes |
| `ADMIN` | Consulter toutes les demandes et modifier leur statut |

## Architecture

| Composant | Technologie | Rôle OAuth 2.0 / OIDC | Port |
|---|---|---|---|
| Serveur d'identité | Keycloak 26.8.1 | Authorization Server, OpenID Provider | 8080 |
| API | Spring Boot 3.5 | Resource Server | 8081 |
| Frontend | React / Vite | Client public | 5173 |
