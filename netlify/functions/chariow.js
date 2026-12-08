// Fonction Serverless Netlify (clé API Chariow 100% cachée côté serveur)
exports.handler = async function (event, context) {
  const apiKey = process.env.CHARIOW_API_KEY;

  if (!apiKey) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Clé API Chariow non configurée.' }),
    };
  }

  try {
    const response = await fetch('https://api.chariow.com/v1/products', {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();
    return {
      statusCode: response.status,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Erreur de connexion à Chariow.' }),
    };
  }
};
