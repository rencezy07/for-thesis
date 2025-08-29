const express = require('express');
const axios = require('axios');
const router = express.Router();

// IMPORTANT: Move your JWT to a secure place in production!
const PINATA_JWT = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiIxYTYxMTc3Ni0wMzYzLTQwZWEtOGY2NS01NjhkYzI0MTlmMDkiLCJlbWFpbCI6InJlbmNla2llMzM2QGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaW5fcG9saWN5Ijp7InJlZ2lvbnMiOlt7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6IkZSQTEifSx7ImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxLCJpZCI6Ik5ZQzEifV0sInZlcnNpb24iOjF9LCJtZmFfZW5hYmxlZCI6ZmFsc2UsInN0YXR1cyI6IkFDVElWRSJ9LCJhdXRoZW50aWNhdGlvblR5cGUiOiJzY29wZWRLZXkiLCJzY29wZWRLZXlLZXkiOiI4Y2ZjZDBjYTk5ODk5YTM1Yjg2ZiIsInNjb3BlZEtleVNlY3JldCI6ImU0NmFiOGZhNWE1MzM2MzY3MTliM2EzNWNhMDMyMGE2YTI0YmJkZmFjNDNhZmYyMTJmMjFjMjE0NjAyZWU3MTYiLCJleHAiOjE3ODc3MjExNjh9.O8t0URCD1zSGPlT301EeQp0M5ILAtdDvK7maK08uKAE";

// GET /api/pinata/pinList?hash=Qm...
router.get('/pinList', async (req, res) => {
  const hash = req.query.hash;
  if (!hash) return res.status(400).json({ error: 'Missing hash param' });
  try {
    const response = await axios.get(`https://api.pinata.cloud/data/pinList?hashContains=${hash}`,
      {
        headers: {
          Authorization: `Bearer ${PINATA_JWT}`
        }
      }
    );
    res.json(response.data);
  } catch (err) {
    res.status(err.response?.status || 500).json({ error: err.message });
  }
});

module.exports = router;
