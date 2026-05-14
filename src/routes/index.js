const express = require('express');
const router = express.Router();
const initAppController = require('../controllers/common');

/* GET home page. */
router.get('/', (req, res) => {
  res.json({ message: 'Welcome to the API' });
});

/* GET init-app */
router.get('/init-app', initAppController.getInitApp);

module.exports = router;