# 🪙 CryptoScope

> **Application Fullstack développée dans le cadre du module "Développement Front-End & Architecture".**
> Ce projet sert de socle technique pour l'intégration de services externes (Python) et la mise en place d'une pipeline CI/CD.

## Description du Projet

CryptoScope est une plateforme web permettant de rechercher, filtrer et comparer les cryptomonnaies en temps réel grâce aux données de l'API publique CoinGecko.
Le projet est divisé en deux parties :

1. **Frontend (React / Redux Toolkit) :** L'interface utilisateur interactive. La gestion d'état est centralisée dans un store Redux unique pour simplifier le développement.
2. **Backend (Proxy Node.js / Express) :** Une API intermédiaire sécurisée (CORS, Rate Limiting) chargée de masquer les clés secrètes et d'interroger l'API publique CoinGecko.

---

## Stack Technique

- **Frontend :** React.js, Redux Toolkit, React-Redux, CSS custom (dark theme)
- **Backend :** Node.js, Express.js, Axios
- **Sécurité :** cors, express-rate-limit, dotenv
- **Qualité & Tests :** Jest, React Testing Library
- **Déploiement :** Vercel (Frontend), Render (Backend)

---

## Installation & Lancement (Local)

### Prérequis

- Node.js (v18 ou supérieur)
- L'extension navigateur **Redux DevTools** installée pour le débogage

### 1. Configuration du Backend (Proxy)

```bash
cd backend
npm install
```

Créez un fichier `.env` à la racine du dossier `backend` et ajoutez :

```env
PORT=5000
COINGECKO_API_URL=https://api.coingecko.com/api/v3
NODE_ENV=development
```

Lancez le serveur :

```bash
npm run dev
```

### 2. Configuration du Frontend

```bash
cd frontend
npm install
npm start
```

L'application Front-End sera accessible sur `http://localhost:3000`.

---

## Architecture du State Redux

L'état global de l'application est géré de manière unidirectionnelle et immuable par Redux.

Voici la structure principale de notre Store :

```javascript
{
  coins: {
    items: [],            // Liste des cryptos récupérées depuis l'API
    selectedCoin: null,   // Détail d'une crypto sélectionnée (modal)
    loading: false,       // État de chargement
    error: null,          // Gestion des erreurs (interceptées via middleware)
    filters: {
      searchQuery: "",    // Recherche textuelle
      currency: "eur",    // Devise de référence
      order: "market_cap_desc", // Critère de tri
      page: 1,            // Pagination
      perPage: 20         // Nombre de résultats par page
    }
  }
}
```

---

## API Reference (Pour l'équipe Python 🐍)

Notre Backend Proxy expose les routes suivantes, prêtes à être consommées par vos scripts d'automatisation :

### `GET /api/coins`

- **Description :** Récupère les cryptomonnaies filtrées depuis l'API CoinGecko.
- **Paramètres de requête :** `?currency=eur&perPage=20&page=1&order=market_cap_desc`

### `GET /api/coins/:id`

- **Description :** Récupère le détail d'une cryptomonnaie spécifique.
- **Exemple :** `/api/coins/bitcoin`

### `GET /api/export` *(Cible pour l'automatisation Python)*

- **Description :** Renvoie un résumé structuré au format JSON des 10 meilleures cryptomonnaies.
- **Usage prévu :** Cette route est conçue pour être interrogée par un script Python afin de générer un rapport PDF/Excel et l'envoyer par email automatiquement.
- **Exemple de réponse :**

```json
{
  "exportDate": "2026-06-16T12:00:00.000Z",
  "currency": "EUR",
  "totalItems": 10,
  "topResults": [
    {
      "rank": 1,
      "id": "bitcoin",
      "name": "Bitcoin",
      "symbol": "BTC",
      "price_eur": 45230.50,
      "market_cap_eur": 885000000000,
      "change_24h_pct": 2.35
    }
  ]
}
```

### `GET /health`

- **Description :** Vérifie que le serveur backend est opérationnel.

---

## Sécurité mise en place

| Mécanisme | Détail |
|-----------|--------|
| **CORS** | Seul `localhost:3000` est autorisé en développement |
| **Rate Limiting** | 100 requêtes maximum par 15 minutes par adresse IP |
| **Variables d'environnement** | La clé API n'est jamais exposée au Frontend (stockée dans `.env`) |
| **Gestion d'erreurs** | Middleware global renvoyant des réponses JSON propres (400 / 404 / 500) |

---

## Fonctionnalités

- Lister les cryptomonnaies par capitalisation boursière
- Rechercher une crypto par nom ou symbole (Bitcoin, ETH...)
- Filtrer par devise (EUR, USD, BTC)
- Trier les résultats (capitalisation, volume, nom)
- Paginer les résultats
- Consulter le détail d'une crypto (prix, variation 24h, volume, cap. marché)
- Exporter les top 10 en JSON via `/api/export` (passerelle Python)

---

## Structure du projet

```
cryptoscope/
├── backend/
│   ├── middlewares/
│   │   ├── corsMiddleware.js
│   │   ├── rateLimiter.js
│   │   └── errorHandler.js
│   ├── routes/
│   │   └── coinRoutes.js
│   ├── services/
│   │   └── coinGeckoService.js
│   ├── .env
│   └── server.js
│
└── frontend/
    └── src/
        ├── store/
        │   └── store.js
        ├── features/coins/
        │   └── coinsSlice.js
        ├── components/
        │   ├── Navbar/
        │   ├── SearchBar/
        │   ├── Filters/
        │   ├── CoinList/
        │   ├── CoinCard/
        │   └── ExportButton/
        ├── pages/
        │   └── Home.jsx
        ├── styles/
        │   └── index.css
        └── App.jsx
```

---

## Dépôt Git

Le code est hébergé sur GitHub avec des commits réguliers. Lors du prochain module Python, des scripts d'Intégration Continue (CI) seront branchés pour automatiser les tests et les déploiements.
