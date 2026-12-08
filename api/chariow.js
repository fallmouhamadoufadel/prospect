// Fonction Serverless Vercel (exécutée côté serveur, clé API 100% cachée)
export default async function handler(req, res) {
  const apiKey = process.env.sk_h3ts1btk_4021cd87fcad18e6368594907191210c;

  if (!apiKey) {
    return res.status(500).json({ error: 'Clé API Chariow non configurée.' });
  }

  try {
    // Exemple : récupération des produits depuis l'API Chariow
    const response = await fetch('https://api.chariow.com/v1/products', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();
    return res.status(response.status).json(data);
  } catch (error) {
    return res.status(500).json({ error: 'Erreur de connexion à Chariow.' });
  }
}
