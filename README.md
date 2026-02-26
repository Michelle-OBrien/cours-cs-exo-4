# 🇮🇳 Planificateur d'Itinéraires Inde

Une application web pour générer des itinéraires personnalisés en Inde en utilisant l'IA Groq.

## Fonctionnalités

- 📝 Interface web intuitive
- 🤖 Génération d'itinéraires alimentée par l'IA Groq
- 🎨 3 styles de voyage : Culture, Nature, Gastronomie
- 📅 Itinéraires jour par jour détaillés
- 🔒 Sécurité : clés API gérées via variables d'environnement

## Prérequis

- Node.js (v16 ou supérieur)
- npm ou yarn
- Une clé API Groq (obtenez-la sur [console.groq.com](https://console.groq.com))

## Installation

1. **Cloner le repository**
```bash
git clone <repo-url>
cd cours-cs-exo-4
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**
```bash
# Copier .env.example vers .env
cp .env.example .env

# Éditer .env et ajouter votre clé API Groq
# GROQ_API_KEY=your_api_key_here
```

## Scripts disponibles

- **Développement avec rechargement automatique** (nodemon)
```bash
npm run dev
```

- **Production**
```bash
npm start
```

Le serveur démarre sur `http://localhost:3000`

## Utilisation

1. Accédez à `http://localhost:3000` dans votre navigateur
2. Remplissez le formulaire :
   - **Villes** : Entrez les villes séparées par des virgules (ex: Delhi, Agra, Jaipur)
   - **Durée** : Spécifiez le nombre de jours (1-30)
   - **Style** : Choisissez votre style de voyage
3. Cliquez sur "Générer l'itinéraire"
4. L'itinéraire jour par jour s'affichera en temps réel

## Structure du projet

```
.
├── public/
│   └── index.html          # Interface frontend
├── server.js               # Backend Express + Groq
├── package.json            # Dépendances
├── .env                    # Variables d'environnement (à ne pas commiter)
├── .env.example            # Template (à commiter)
├── .gitignore              # Fichiers ignorés par Git
└── README.md               # Ce fichier
```

## Variables d'environnement

### `.env` (local, non commité)
```
GROQ_API_KEY=sk_your_actual_key_here
PORT=3000
```

### `.env.example` (template, à commiter)
```
GROQ_API_KEY=
PORT=3000
```

## Sécurité

- ✅ Les clés API ne sont jamais en dur dans le code
- ✅ `.env` est ignoré par Git (voir `.gitignore`)
- ✅ `.env.example` sert de template sans données sensibles
- ✅ Validation des données côté serveur

## Architecture

### Frontend (HTML/CSS/JS)
- Formulaire réactif pour saisir les paramètres
- Appel AJAX au backend
- Affichage dynamique des résultats
- Gestion des erreurs utilisateur

### Backend (Node.js/Express)
- Serveur Express pour servir le frontend et l'API
- Endpoint POST `/api/itinerary` pour générer les itinéraires
- Intégration avec l'API Groq via le modèle `mixtral-8x7b-32768`
- Validation complète des données
- Gestion des erreurs robuste

## Modèle IA utilisé

- **Groq** : `mixtral-8x7b-32768`
- API endpoint : `https://api.groq.com/openai/v1`

## Troubleshooting

### Erreur : "Clé API Groq non configurée"
- Vérifiez que le fichier `.env` existe
- Assurez-vous que `GROQ_API_KEY` est défini
- Redémarrez le serveur

### Erreur : "Clé API Groq invalide"
- Vérifiez votre clé sur [console.groq.com](https://console.groq.com)
- Assurez-vous que la clé n'a pas d'espaces avant/après
- Redémarrez le serveur après modification de `.env`

### Le serveur ne démarre pas
```bash
# Vérifier que le port 3000 est disponible
lsof -i :3000

# Utiliser un port différent
PORT=3001 npm run dev
```

## Développement

### Ajouter une nouvelle style de voyage
1. Ajouter une option dans `public/index.html`
2. Ajouter la description dans `server.js` (objet `styleDescriptions`)

### Modifier le modèle Groq
Éditer dans `server.js` la ligne :
```javascript
model: 'mixtral-8x7b-32768'
```

Modèles disponibles sur Groq :
- `mixtral-8x7b-32768`
- `llama2-70b-4096`
- `llama-3.1-70b-versatile`

## Licence

MIT

## Support

Pour toute question ou problème, veuillez créer une issue dans le repository.