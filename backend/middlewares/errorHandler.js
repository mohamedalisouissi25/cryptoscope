const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`);
  if (err.message?.startsWith('CORS bloqué'))
    return res.status(403).json({ status: 403, error: 'Accès refusé', message: err.message });
  if (err.status === 400)
    return res.status(400).json({ status: 400, error: 'Requête invalide', message: err.message });
  if (err.status === 404)
    return res.status(404).json({ status: 404, error: 'Non trouvé', message: err.message });
  if (err.isAxiosError)
    return res.status(502).json({ status: 502, error: 'Erreur API externe', message: err.message });
  return res.status(500).json({ status: 500, error: 'Erreur interne', message: 'Erreur inattendue.' });
};

const notFound = (req, res, next) => {
  const err = new Error(`Route "${req.method} ${req.originalUrl}" introuvable`);
  err.status = 404;
  next(err);
};

module.exports = { errorHandler, notFound };