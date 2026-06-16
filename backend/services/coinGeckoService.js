const axios = require('axios');
const BASE_URL = process.env.COINGECKO_API_URL || 'https://api.coingecko.com/api/v3';

const getHeaders = () => {
  const h = { Accept: 'application/json' };
  if (process.env.COINGECKO_API_KEY) h['x-cg-pro-api-key'] = process.env.COINGECKO_API_KEY;
  return h;
};

const getCoins = async ({ vsCurrency = 'eur', perPage = 20, page = 1, order = 'market_cap_desc', ids = '' } = {}) => {
  const params = { vs_currency: vsCurrency, order, per_page: perPage, page, sparkline: false, price_change_percentage: '24h' };
  if (ids) params.ids = ids;
  const r = await axios.get(`${BASE_URL}/coins/markets`, { headers: getHeaders(), params, timeout: 10000 });
  return r.data;
};

const getCoinById = async (coinId) => {
  const r = await axios.get(`${BASE_URL}/coins/${coinId}`, {
    headers: getHeaders(),
    params: { localization: false, tickers: false, market_data: true, community_data: false, developer_data: false },
    timeout: 10000,
  });
  return r.data;
};

const getExportData = async () => {
  const coins = await getCoins({ vsCurrency: 'eur', perPage: 10 });
  return {
    exportDate: new Date().toISOString(),
    currency: 'EUR',
    totalItems: coins.length,
    topResults: coins.map((c) => ({
      rank: c.market_cap_rank,
      id: c.id,
      name: c.name,
      symbol: c.symbol.toUpperCase(),
      price_eur: c.current_price,
      market_cap_eur: c.market_cap,
      change_24h_pct: c.price_change_percentage_24h,
    })),
  };
};

module.exports = { getCoins, getCoinById, getExportData };