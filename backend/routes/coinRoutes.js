const express = require('express');
const router = express.Router();
const { getCoins, getCoinById, getExportData } = require('../services/coinGeckoService');

router.get('/coins', async (req, res, next) => {
  try {
    const { currency = 'eur', perPage = 20, page = 1, order = 'market_cap_desc', ids = '' } = req.query;
    const allowed = ['market_cap_desc', 'market_cap_asc', 'volume_desc', 'id_asc', 'id_desc'];
    if (!allowed.includes(order)) {
      const err = new Error(`Ordre "${order}" invalide.`); err.status = 400; return next(err);
    }
    const coins = await getCoins({ vsCurrency: currency, perPage: Math.min(parseInt(perPage), 250), page: parseInt(page), order, ids });
    res.json({ status: 'ok', count: coins.length, page: parseInt(page), data: coins });
  } catch (err) { next(err); }
});

router.get('/coins/:id', async (req, res, next) => {
  try {
    const coin = await getCoinById(req.params.id);
    res.json({ status: 'ok', data: coin });
  } catch (err) {
    if (err.response?.status === 404) { err.status = 404; err.message = `Crypto "${req.params.id}" introuvable`; }
    next(err);
  }
});

router.get('/export', async (req, res, next) => {
  try { res.json(await getExportData()); }
  catch (err) { next(err); }
});

module.exports = router;