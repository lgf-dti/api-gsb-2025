# api-gsb-2025

API REST avec Express.js, TypeScript, et MongoDB pour la gestion des visiteurs, praticiens et visites.

## 🔧 Configuration

### Variables d'environnement

Créez un fichier `.env` à la racine du projet en vous basant sur `.env.example`:

```bash
cp .env.example .env
```

Variables disponibles:
- `PORT`: Port du serveur (par défaut: 3000)
- `NODE_ENV`: Environnement d'exécution (development/production)
- `MONGODB_URI`: URI de connexion MongoDB
- `CORS_ORIGIN`: Liste des origines autorisées pour CORS (séparées par des virgules)

### Configuration CORS

La sécurité CORS est configurée différemment selon l'environnement:

#### En développement (`NODE_ENV=development`)
- Accepte toutes les origines pour faciliter le développement
- Credentials autorisés

#### En production (`NODE_ENV=production`)
- Seules les origines listées dans `CORS_ORIGIN` sont autorisées
- Si `CORS_ORIGIN` n'est pas défini, les origines par défaut sont `http://localhost:3000` et `http://localhost:4200`
- Exemple de configuration production:
  ```
  CORS_ORIGIN=https://app.exemple.com,https://admin.exemple.com
  ```

## 🚀 Installation

```bash
# Installation des dépendances
npm install

# Démarrage en développement
npm run dev

# Build pour production
npm run build

# Démarrage en production
npm start
```

## 📡 Endpoints

- `GET /` - Informations sur l'API
- `GET /health` - Vérification de l'état de l'API
- `/api/visiteurs` - Gestion des visiteurs
- `/api/praticiens` - Gestion des praticiens
- `/api/visites` - Gestion des visites

## 🔒 Sécurité

- Configuration CORS sécurisée avec liste blanche d'origines
- Protection contre les requêtes non autorisées
- Variables d'environnement pour les configurations sensibles
