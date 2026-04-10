const { Router } = require('express');
const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Welcome to the API' });
});

router.get('/marco', (req, res) => {
  res.json({ project: 'REST API', version: '1.0' });
});

router.get('/ping', (req, res) => {
  res.json({ message: 'pong' });
});

module.exports = router;