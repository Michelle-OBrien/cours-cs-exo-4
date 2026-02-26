import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize Groq client
const client = new OpenAI({
    apiKey: process.env.GROQ_API_KEY,
    baseURL: 'https://api.groq.com/openai/v1',
});

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/api/itinerary', async (req, res) => {
    try {
        const { cities, duration, style } = req.body;

        // Validation
        if (!cities || !duration || !style) {
            return res.status(400).json({ error: 'Tous les champs sont requis' });
        }

        if (duration < 1 || duration > 30) {
            return res.status(400).json({ error: 'La durée doit être entre 1 et 30 jours' });
        }

        if (!['culture', 'nature', 'food'].includes(style)) {
            return res.status(400).json({ error: 'Style invalide' });
        }

        // Check if API key is configured
        if (!process.env.GROQ_API_KEY) {
            return res.status(500).json({ error: 'Clé API Groq non configurée' });
        }

        // Prepare prompt for Groq
        const styleDescriptions = {
            culture: 'patrimoine culturel, temples, musées, histoire',
            nature: 'parcs naturels, montagnes, cascades, trek',
            food: 'cuisine locale, marchés alimentaires, restaurants traditionnels, dégustations'
        };

        const prompt = `Tu es un guide touristique expert en Inde. Crée un itinéraire détaillé pour ${duration} jours dans les villes: ${cities}.

Style de voyage: ${styleDescriptions[style]}

Retourne l'itinéraire jour par jour au format JSON strict (sans markdown, juste du JSON valide):
{
  "jour_1": "Description détaillée du jour 1...",
  "jour_2": "Description détaillée du jour 2...",
  ...
}

Chaque description doit inclure les activités principales, les repas recommandés, et les sites à visiter.`;

        // Call Groq API
        const response = await client.chat.completions.create({
            model: 'llama-3.1-8b-instant',
            messages: [
                { role: 'user', content: prompt }
            ],
            temperature: 0.7,
            max_tokens: 2000,
        });

        // Extract response text
        const responseText = response.choices[0]?.message?.content || '';

        // Parse JSON from response
        let itinerary;
        try {
            // Try to extract JSON from the response
            const jsonMatch = responseText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                itinerary = JSON.parse(jsonMatch[0]);
            } else {
                itinerary = { error: responseText };
            }
        } catch (parseError) {
            // If JSON parsing fails, return raw response
            itinerary = { raw: responseText };
        }

        res.json({ itinerary });

    } catch (error) {
        console.error('Erreur API Groq:', error.message);
        
        if (error.status === 401) {
            return res.status(401).json({ error: 'Clé API Groq invalide' });
        }
        
        res.status(500).json({ 
            error: 'Erreur lors de la génération de l\'itinéraire: ' + error.message 
        });
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Erreur serveur' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
    if (!process.env.GROQ_API_KEY) {
        console.warn('⚠️  GROQ_API_KEY non définie dans .env');
    }
});
