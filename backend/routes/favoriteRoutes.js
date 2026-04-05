const express = require('express');
const router = express.Router();
const favoriteController = require('../controllers/favoriteController');
const authMiddleware = require('../middleware/authMiddleware');

router.post('/add', authMiddleware, favoriteController.addToFavorites);
router.delete('/remove/:songId', authMiddleware, favoriteController.removeFromFavorites);
router.get('/', authMiddleware, favoriteController.getUserFavorites);

module.exports = router;